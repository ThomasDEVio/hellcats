//
//- upon receiving an NFT from a user, we should check if the user has an unconfirmed order for that NFT
//-- if they don't create one & keep checking if they paid $25
//-- if they did, (and make sure the transaction is unique, as in they haven't paid just once and swap free afterwards), if everything is ok and they paid, PICK them a semi-random NFT based on their rarity, save in db as unconfirmed, send result to front-end
//
//--periodically check the database for unconfirmed orders, and if their payment & NFT transaction are both confirmed AND have paid $25, send the chosen NFT to the user and mark the order as confirmed
//
//

//
//
//check if both payment and nft transfer are confirmed, if they are, send the chosen nft to the user and mark the order as confirmed, if they are not, do nothing
//-----when sending NFT to user, create log in database

import { NextApiRequest, NextApiResponse } from "next";
import prisma from "@/components/prisma";
let USDCprice = 25 * 10 ** 6;
let HellCatsAddress = "0x09421f533497331e1075fdca2a16e9ce3f52312b";

export default async function handle(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    res.status(500).json({ message: "GET request not allowed" });
  } else if (req.method === "POST") {
    let body = req.body;

    try {
      //   let typeOfTransaction = checkTypeOfTransaction(body);
      //   if (typeOfTransaction == "USDC") {
      //     //its a usdc transaction
      //     await usdcTransactionReceived(body);
      //   } else if (typeOfTransaction == "NFT") {
      //     //its an nft transaction
      //     await nftTransactionReceived(body);
      //   } else {
      //     console.log("unknown transaction type", typeOfTransaction);
      //   }
      //   //check if we have both unconfirmed payment & NFT transfer

      if (body?.nftTransfers[0]?.contract == HellCatsAddress) {
        await handleNFTtransfer(body);
      }

      if (body?.erc20Transfers[0]?.contract == "0x2791bca1f2de4661ed88a30c99a7a9449aa84174") {
        await handleUSDCtransfer(body);
      }
      //check if we have both unconfirmed payment &  unconfirmed NFT transfer
      //check if we have both confirmed payment & confirmed NFT transfer

      await checkOrder(body);

      return res.status(200).json({ success: "Success" });
    } catch (error) {
      console.log("error on swapshop handler", error);
    }
  }
}

async function checkOrder(body: any) {
  let wallet = body?.erc20Transfers[0]?.from || body.nftTransfers[0]?.from;
  let paymentHash = body?.erc20Transfers[0]?.transactionHash;
  let nftTransferHash = body?.nftTransfers[0]?.transactionHash;
  //if process.env.NEXT_PUBLIC_BUILD_ENVIRONMENT == "development"  console .log this is checkOrder, make sure code is working
  if (process.env.NEXT_PUBLIC_BUILD_ENVIRONMENT == "development") console.log("This is checkOrder");

  //find all transactions made by this wallet that have both a payment or and transfer hash
  let swaps = await prisma.swaps.findMany({
    where: {
      wallet: wallet,
      swapFinished: false,
      paymentHash: paymentHash,
      nftTransferHash: nftTransferHash,
    },
    orderBy: {
      id: "asc",
    },
  });
  console.log("swaps", swaps);
  //check if they have both a payment and nft transfer hash
  let swapsWithBoth = swaps.filter((swap: any) => swap.paymentHash && swap.nftTransferHash);
  if (swapsWithBoth.length > 0) {
    if (process.env.NEXT_PUBLIC_BUILD_ENVIRONMENT == "development") console.log("swapsWithBoth length > 0");

    //check if both are confirmed
    let swap = swapsWithBoth[0];
    if (swap.paymentStatus && swap.nftReceivedStatus) {
      //send the chosen nft to the user and mark the order as confirmed
      await sendNFT(swap);
    }

    //check if either are unconfirmed
    if (!swap.paymentStatus || !swap.nftReceivedStatus) {
      //check if NFT isn't chosen
      if (swap.chosenNFT == null) {
        //choose an NFT for the user
        await chooseNFT(swap);
      }else{
        console.log("NFT already chosen")
      }
    }
  }
}

async function sendNFT(swap: any) {
  if (process.env.NEXT_PUBLIC_BUILD_ENVIRONMENT == "development") console.log("sending NFT");
  //send the chosen nft to the user and mark the order as confirmed
  //send the chosen nft to the user
  //mark the order as confirmed
  await prisma.swaps.update({
    where: {
      id: swap.id,
    },
    data: {
      swapFinished: true,
    },
  });
  console.log("sending nft to user", swap);


  //make a server side function to send an NFT using a private key

}

async function chooseNFT(swap: any) {
  if (process.env.NEXT_PUBLIC_BUILD_ENVIRONMENT == "development") console.log("choosing NFT");
  //choose an NFT for the user
  //save in db as unconfirmed
  //send result to front-end
  let chosenNFT = 60;
  await prisma.swaps.update({
    where: {
      id: swap.id,
    },
    data: {
      chosenNFT: chosenNFT,
    },
  });
}

async function handleUSDCtransfer(body: any) {
  if (process.env.NEXT_PUBLIC_BUILD_ENVIRONMENT == "development") console.log("erc20 transfer received", body.confirmed);
  let wallet = body.erc20Transfers[0].from;
  let paymentHash = body.erc20Transfers[0].transactionHash;
  let amount = parseInt(body.erc20Transfers[0].value);
  if (amount < USDCprice && process.env.NEXT_PUBLIC_BUILD_ENVIRONMENT != "development") {
    console.log("wrong amount of USDC sent", amount);
    return;
  }

  if (body.confirmed) {
    //update the order for this wallet
    await confirmedPayment(wallet, paymentHash);
  } else {
    //create a new order for this wallet
    await unconfirmedPayment(wallet, paymentHash);
  }
}

async function handleNFTtransfer(body: any) {
  if (process.env.NEXT_PUBLIC_BUILD_ENVIRONMENT == "development") console.log("NFT transfer received", body.confirmed);
  let wallet = body.nftTransfers[0].from;
  let nftTransferHash = body.nftTransfers[0].transactionHash;
  let nftReceived = parseInt(body.nftTransfers[0].tokenId);

  if (body.confirmed) {
    //update the order for this wallet
    await confirmedNFTtransfer(wallet, nftTransferHash, nftReceived);
  } else {
    //create a new order for this wallet
    await unconfirmedNFTtransfer(wallet, nftTransferHash, nftReceived);
  }
}

async function confirmedNFTtransfer(wallet: string, nftTransferHash: string, nftReceived: number) {
  //find all orders from wallet
  let swaps = await prisma.swaps.findMany({
    where: {
      wallet: wallet,
      swapFinished: false,
      nftTransferHash: nftTransferHash,
      nftReceived: nftReceived,
    },
    orderBy: {
      id: "asc",
    },
  });

  if (swaps.length == 0) {
    console.log("no swaps found for this nft transfer", wallet, nftTransferHash, nftReceived);
    return;
  }

  //confirm the oldest order
  let swap = swaps[0];
  await prisma.swaps.update({
    where: {
      id: swap.id,
    },
    data: {
      nftReceivedStatus: true,
    },
  });
}

async function unconfirmedNFTtransfer(wallet: string, nftTransferHash: string, nftReceived: number) {
  //check if wallet already has an order, if they do, add this payment to it
  let swaps = await prisma.swaps.findMany({
    where: {
      wallet: wallet,
      swapFinished: false,
      nftTransferHash: null,
    },
    orderBy: {
      id: "asc",
    },
  });
  if (swaps.length > 0) {
    //add this payment to the oldest order
    let swap = swaps[0];
    await prisma.swaps.update({
      where: {
        id: swap.id,
      },
      data: {
        nftTransferHash: nftTransferHash,
        nftReceived: nftReceived,
        nftReceivedStatus: false,
      },
    });
  } else {
    //create a new order
    await prisma.swaps.create({
      data: {
        wallet: wallet,
        nftTransferHash: nftTransferHash,
        nftReceived: nftReceived,
        nftReceivedStatus: false,
      },
    });
  }
}

async function confirmedPayment(wallet: string, paymentHash: string) {
  //find all orders from wallet
  let swaps = await prisma.swaps.findMany({
    where: {
      wallet: wallet,
      swapFinished: false,
      paymentHash: paymentHash,
    },
    orderBy: {
      id: "asc",
    },
  });

  if (swaps.length == 0) {
    console.log("no swaps found for this payment", wallet, paymentHash);
    return;
  }

  //confirm the oldest order
  let swap = swaps[0];
  await prisma.swaps.update({
    where: {
      id: swap.id,
    },
    data: {
      paymentStatus: true,
    },
  });
}

async function unconfirmedPayment(wallet: string, paymentHash: string) {
  //check if wallet already has an order, if they do, add this payment to it
  let swaps = await prisma.swaps.findMany({
    where: {
      wallet: wallet,
      swapFinished: false,
      paymentHash: null,
    },
    orderBy: {
      id: "asc",
    },
  });
  if (swaps.length > 0) {
    //add this payment to the order
    await prisma.swaps.update({
      where: {
        id: swaps[0].id,
      },
      data: {
        paymentHash: paymentHash,
      },
    });
    return;
  } else {
    //create a new order
    await prisma.swaps.create({
      data: {
        wallet: wallet,
        paymentHash: paymentHash,
        paymentStatus: false,
      },
    });
  }
}

///all possible cases
///we get an unconfirmed usdc payment
///we get a confirmed usdc payment
///we get an unconfirmed nft transfer
///we get a confirmed nft transfer
//in each case we need to check if the wallet has an order, if they do, add this transaction to it
//if they dont, create a new order
//if they have multiple orders, add it to the oldest unconfirmed order
//every time we get a transaction, check if we have both a confirmed usdc payment and a confirmed nft transfer, if we do, send the chosen nft & mark swapFinished
//if we have both but one or both are unconfirmed, do chose the NFT and tell front-end to wait for confirmation
