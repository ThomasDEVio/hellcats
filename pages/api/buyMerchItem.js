import prisma from "../../components/prisma";
import spendPoints from "../../lib/spendPoints";
import { SMTPClient } from "emailjs";

const howManyItemsCanUserBuy = 2;
export default async function handle(req, res) {
  if (req.method === "POST") {
    try {
      const { userFormData, transaction, status, props } = req.body;
      let transactionHash, wallet;
      if (status === "pending") {
        transactionHash = transaction.hash;
        wallet = transaction.from;
      } else if (status === "confirmed") {
        transactionHash = transaction.transactionHash;
        wallet = transaction.from;
      }

      const reply = await handleBuyMerchForUser(wallet.toLowerCase(), userFormData, props, transactionHash, status);

      if (reply.purchase_status == "success") {
        return res.status(200).json({ status: "succes", response: "Order added to database" });
      } else if (reply.purchase_status == "order_completed") {
        return res.status(200).json({ status: "order_completed", response: "Order marked as checked & completed" });
      } else if (reply.purchase_status == "warning") {
        return res.status(200).json({ status: "warning", response: reply.response });
      } else if (reply.purchase_status == "error") {
        console.log("Error on buymerchitem.js !!!!!!");
        console.log(reply);
        return res.status(200).json({ status: "error", response: reply.response });
      }
    } catch (error) {
      console.log(error);
      return res.status(200).json({ status: "error", response: "Error, please contact support on discord. Error #3" });
    }
  } else if (req.method === "GET") {
    let reply = "Not allowed";
    return res.status(201).send(reply);
  }
}

async function handleBuyMerchForUser(wallet, userFormData, props, transactionHash, status) {
  const item = props?.props?.item;
  const title = item?.title;
  const amount = parseInt(props?.merchItemQuantity);
  const size = props?.merchItemSize;
  const price = item?.price;
  let pointsToSpend = amount * price;
  const client = new SMTPClient({
    user: process.env.mail,
    password: process.env.emailpassword,
    host: "SMTP.titan.email",
    ssl: true,
  });

  if (props.props?.wallet.toLowerCase() !== wallet.toLowerCase()) {
    return { purchase_status: "error", response: "Wallets don't match!" };
  }
  if (status === "confirmed") {
    let updateOrder;
    try {
      //mark order as completed
      updateOrder = await prisma.purchases.updateMany({
        where: {
          type: "merch",
          title: title,
          amount: parseInt(amount),
          owner: wallet,
          purchases_extra_details: JSON.stringify({
            status: "pending",
            transactionHash: transactionHash,
            size: size,
            amount: amount,
            userFormData: JSON.stringify(userFormData),
          }),
        },
        data: {
          purchases_extra_details: JSON.stringify({
            status: "confirmed",
            transactionHash: transactionHash,
            size: size,
            amount: amount,
            userFormData: JSON.stringify(userFormData),
          }),
        },
      });
    } catch (error) {
      console.log(error);
    }
    if(updateOrder){
      return { purchase_status: "order_completed" };
    }
  }
  //check if merchPurchaseCount + amount is over howManyItemsCanUserBuy
  const merchPurchased = await prisma.purchases.findMany({
    where: {
      owner: wallet,
      type: "merch",
    },
  });
  //foreach purchase found, add their amounts to merchPurchasedCount
  let merchPurchasedCount = 0;
  merchPurchased.forEach((purchase) => {
    merchPurchasedCount += parseInt(purchase.amount);
  });
  if (merchPurchasedCount + amount > howManyItemsCanUserBuy) {
    console.log("Refund user because he has already bought " + howManyItemsCanUserBuy + " items!", wallet, merchPurchasedCount, amount);
    return {
      purchase_status: "warning",
      response:
        "You have already bought " +
        howManyItemsCanUserBuy +
        " items, you can't buy anymore! Contact support on Discord for refund if you already paid!",
    };
  }

  var startTime = performance.now();
  //then spend points
  let spendPointsResponse = await spendPoints(wallet, pointsToSpend);

  if (spendPointsResponse.response === true) {
    console.log("decremented user balance from: ", wallet, " by: ", amount * price + " for buying " + title);

    //then modify stock
    // ASTA VA FI IMPORTANT DUPA CE SE CUMPARA CA SA SCAD STOCU
    let itemMerchSizesFromDBParsed;
    const itemMerchSizesFromDB = await prisma.marketplace.findUnique({
      where: { title },
    });
    try {
      itemMerchSizesFromDBParsed = JSON.parse(itemMerchSizesFromDB.extra_details);
      let newStock = itemMerchSizesFromDBParsed[size].amount - amount;
      if (newStock < 0) {
        console.log("Refund user because stock is not enough!", wallet, newStock, amount);
        return {
          purchase_status: "warning",
          response: "Stock is not enough, you can't buy anymore! Contact support on Discord for refund if you already paid!",
        };
      }
      itemMerchSizesFromDBParsed[size].amount = newStock;
    } catch (error) {
      console.log("Error parsing extra_details from DB for item: ", title);
      console.log("Must refund user!");
      console.log(error);
    }

    const modifyStock = await prisma.marketplace.update({
      where: { title },
      data: {
        extra_details: JSON.stringify(itemMerchSizesFromDBParsed),
      },
    });

    //then add order to purchases, transaction hash to purchases_extra_details

    if (modifyStock) {
      await prisma.purchases.create({
        data: {
          type: itemMerchSizesFromDB.type,
          title: itemMerchSizesFromDB.title,
          amount: parseInt(amount),
          image: itemMerchSizesFromDB.image,
          date: new Date().getTime().toString(),
          price: itemMerchSizesFromDB.price,
          currency: itemMerchSizesFromDB.currency,
          owner: wallet,
          purchases_extra_details: JSON.stringify({
            status: status,
            transactionHash: transactionHash,
            size: size,
            amount: amount,
            userFormData: JSON.stringify(userFormData),
          }),
        },
      });
    } else {
      console.log("FATAL ERROR -- Spent points for user but failed to create order!");
      console.log(
        "ERROR REVERT THIS: decremented user balance from: ",
        wallet,
        " by: ",
        amount * itemMerchSizesFromDB.price + " for buying raffle ticket"
      );
      console.log("Not adding to purchases table!");
    }
    var endTime = performance.now();
    console.log(`spendPoints on buyMerchItemtook ${parseInt(endTime - startTime)} milliseconds`);

    //then email
    let message_text = "Email: " + userFormData.email + "\r\n";
    message_text += "First Name: " + userFormData.first_name + "\r\n";
    message_text += "Last Name: " + userFormData.last_name + "\r\n";
    message_text += "Country: " + userFormData.country + "\r\n";
    message_text += "State/County: " + userFormData.state_county + "\r\n";
    message_text += "Town/City: " + userFormData.town_city + "\r\n";
    message_text += "Street Address: " + userFormData.street_address + "\r\n";
    message_text += "Zip code: " + userFormData.zip_code + "\r\n";
    message_text += "Region: " + userFormData.region + "\r\n";
    message_text += "Transaction hash, please check: https://polygonscan.com/tx/" + transactionHash + "\r\n";
    let receiverEmail = process.env.NEXT_PUBLIC_BUILD_ENVIRONMENT === "development" ? process.env.development_orders_email : process.env.production_orders_email;
    try {
      await client.sendAsync({
        from: process.env.mail,
        to: receiverEmail,
        subject: "New order - HellCats Merch store",
        text: message_text,
      });
      return { purchase_status: "success" }; //OR NOT IF ERRORED OUT
    } catch (e) {
      console.log("Error sending email");
      console.log(e);
      return { purchase_status: "error" };
    }
  } else {
    console.log("error on line 172 spendPointsResponse inside buyMerchItem!");
    console.log(spendPointsResponse);
    return { status: "error", error: spendPointsResponse, time: new Date().toString() };
  }
}
