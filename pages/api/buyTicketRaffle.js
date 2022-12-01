import prisma from "../../components/prisma";
import spendPoints from "../../libs/spendPoints";

export default async function handle(req, res) {
  if (req.method === "POST") {
    let previousData;
    try {
      const { title, amount, wallet } = req.body.options;
      const reply = await handleBuyTicketsForUser(wallet, amount, title);
      if (reply.status !== "error") {
        return res.status(200).json({ response: "modified" });
      } else {
        console.log(reply);
        return res.status(200).json({ response: "Error, please contact support on discord." });
      }
    } catch (error) {
      console.log(error);
      return res.status(200).json({ response: "Error, please contact support on discord." });
    }
  } else if (req.method === "GET") {
    const { wallet, amount, title } = req.query;
    const reply = await handleBuyTicketsForUser(wallet, amount, title);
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

  var startTime = performance.now();
  let spendPointsResponse = await spendPoints(wallet, pointsToSpend);

  if (spendPointsResponse.response === true) {
    console.log("decremented user balance from: ", wallet, " by: ", amount * previousValue.price + " for buying raffle ticket");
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
    if(modify){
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
    }else{
      console.log("FATAL ERROR -- Spent points for user but failed to update raffle ticket count!");
      console.log("ERROR REVERT THIS: decremented user balance from: ", wallet, " by: ", amount * previousValue.price + " for buying raffle ticket");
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