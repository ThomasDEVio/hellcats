import prisma from "../../components/prisma";
import spendPoints from "../../lib/spendPoints";
import { ethers } from "ethers";
import { getCookie, deleteCookie } from "cookies-next";

export default async function handle(req, res) {
  if (req.method === "POST") {
    try {
      const { title, amount, wallet } = req.body.options;
      let signedMessage = getCookie(wallet, { req, res });
      const verified = ethers.utils
        .verifyMessage(process.env.NEXT_PUBLIC_SIGN_MESSAGE, signedMessage)
        .toLocaleLowerCase();

      if (wallet !== verified) {
        console.log("Wallets don't match on buyTicketRaffle.js");
        console.log(wallet);
        console.log(verified);
        deleteCookie(wallet, { req, res });
        return res.status(500).json("Error");
      }else{
        console.log("Wallets match");
        console.log(wallet);
        console.log(verified);
      }
      const reply = await handleBuyTicketsForUser(wallet, amount, title);
      if (reply.status == "success") {
        return res.status(200).json({ response: "modified" });
      } else if (reply.status == "warning") {
        return res.status(200).json({ response: reply.message });
      } else if (reply.status == "error") {
        console.log(reply);
        return res.status(200).json({ response: "Error, please contact support on discord. Error #1" });
      }
    } catch (error) {
      console.log(error);
      return res.status(200).json({ response: "Error, please contact support on discord. Error #2" });
    }
  } else if (req.method === "GET") {
    let reply = 'Not allowed';
    res.status(201).send(reply);
  }
}

async function handleBuyTicketsForUser(wallet, amount, title) {
  console.log("handleBuyTicketsForUser", wallet, amount);
  let previousData;

  const previousValue = await prisma.marketplace.findUnique({
    where: { title },
  });
  try {
    previousData = JSON.parse(previousValue.extra_details);
  } catch (error) {
    previousData = "";
  }
  let pointsToSpend = amount * (await previousValue.price);

  if (previousValue.ticket_cap) {
    let user_current_tickets = parseInt(previousData[wallet]?.amount) || 0;
    if (previousValue.ticket_cap < user_current_tickets + parseInt(amount)) {
      if (previousValue.ticket_cap == user_current_tickets) {
        return { status: "warning", message: "Amount too large, ticket cap reached, you can't buy anymore!" };
      }
      return {
        status: "warning",
        message: "Amount too large, ticket cap reached, you may only buy " + (previousValue.ticket_cap - user_current_tickets) + " more tickets!",
      };
    }
  }
  var startTime = performance.now();
  let spendPointsResponse = await spendPoints(wallet, pointsToSpend);

  if (spendPointsResponse.response === true) {
    console.log("decremented user balance from: ", wallet, " by: ", amount * previousValue.price + " for buying raffle ticket "+title);
    let addExtraUser = {
      ...previousData,
      [wallet]: {
        amount: parseInt(amount) + parseInt(previousData?.[wallet]?.amount) || parseInt(amount), //get dynamic amount
      },
    };

    const modify = await prisma.marketplace.update({
      where: { title },
      data: {
        extra_details: JSON.stringify(addExtraUser),
      },
    });
    if (modify) {
      await prisma.purchases.create({
        data: {
          type: previousValue.type,
          title: previousValue.title,
          amount: parseInt(amount),
          image: previousValue.image,
          date: new Date().getTime().toString(),
          price: previousValue.price,
          currency: previousValue.currency,
          owner: wallet,
        },
      });
    } else {
      console.log("FATAL ERROR -- Spent points for user but failed to update raffle ticket count!");
      console.log("ERROR REVERT THIS: decremented user balance from: ", wallet, " by: ", amount * previousValue.price + " for buying raffle ticket "+title);
      console.log("Not adding to purchases table!");
    }
    var endTime = performance.now();
    console.log(`spendPoints took ${parseInt(endTime - startTime)} milliseconds`);
    return { status: "success" };
  } else {
    console.log("error on line 64 spendPointsResponse!");
    return { status: "error", error: spendPointsResponse, time: new Date().toString() };
  }
}
