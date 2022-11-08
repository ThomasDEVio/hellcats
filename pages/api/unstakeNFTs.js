import prisma from "../../components/prisma";
import { getCookie, deleteCookie } from "cookies-next";
import { ethers } from "ethers";

export default async function handle(req, res) {
  if (req.method === "GET") {
    res.status(201).send("GET");
  } else if (req.method === "POST") {
    try {
      let wallet = req.body.wallet.toLowerCase();
      let nft = req.body.nft;
      let signedMessage = getCookie(wallet, { req, res });
      const verified = ethers.utils
        .verifyMessage(process.env.NEXT_PUBLIC_SIGN_MESSAGE, signedMessage)
        .toLocaleLowerCase();
      console.log(verified);

      if (wallet !== verified) {
        console.log("Wallets don't match");
        console.log(wallet);
        console.log(verified);
        deleteCookie(wallet, { req, res });
        return res.status(200).json("Error");
      }

      if (wallet.length == 42) {
        let data = await unstakeNFTs(wallet, nft);
        if (data?.length == 0) {
          return res.status(200).json("Empty");
        } else {
          return res.status(200).json(data);
        }
      } else {
        return res.status(200).json("Error");
      }
    } catch (error) {
      console.log(error);
      return res.status(200).json("Error");
    }
  }

  function whichCollection(title) {
    title = title.toLowerCase();
    if (title.includes("cat")) {
      return "hellcats";
    } else if (title.includes("hound")) {
      return "hellhounds";
    } else {
      return "hellhounds";
    }
  }

  async function unstakeIndividualNFT(wallet, nfts) {
    let which_collection = whichCollection(nfts);
    let nft_metadata_number = nfts.split("#")[1];
    let nft;
    if (nft_metadata_number === undefined) {
      nft = await prisma[which_collection].findMany({
        where: { name: nfts },
      });
    } else {
      nft = await prisma[which_collection].findMany({
        where: { nft_metadata_number },
      });
    }

    if (nft[0]?.staked == false) {
      console.log("already unstaked");
      return "Already Unstaked";
    } else {
      let points = nft[0].points;
      await prisma.users.update({
        where: { wallet },
        data: { current_balance: { decrement: points } },
      });

      let update = await prisma[which_collection].update({
        where: { nft_metadata_number: nft[0].nft_metadata_number },
        data: { staked: false, date_staked: undefined, points: 0 },
      });

      if (update) {
        return "Unstaked";
      } else {
        return "Error";
      }
    }
  }

  async function unstakeNFTs(wallet, nfts) {
    if (nfts === undefined) {
      //must unstake all users NFTs based on wallet
      console.log("Unstaking all NFTs for wallet: " + wallet);
      try {
        let hellcats = await prisma.hellcats.findMany({
          where: { owner: wallet, staked: true },
        });
        let hellhounds = await prisma.hellhounds.findMany({
          where: { owner: wallet, staked: true },
        });
        let unstakedData = [];
        Object.keys(hellcats).forEach((key) => {
          let nft_metadata_name = hellcats[key].name;
          unstakeIndividualNFT(wallet, nft_metadata_name);
        });
        Object.keys(hellhounds).forEach((key) => {
          let nft_metadata_name = hellhounds[key].name;
          unstakeIndividualNFT(wallet, nft_metadata_name);
        });
        return "Unstaked all users NFTs " + wallet;
      } catch (error) {
        console.log(error);
        return "Error";
      }
    } else {
      //we have only one NFT
      return await unstakeIndividualNFT(wallet, nfts);
    }
  }
}
