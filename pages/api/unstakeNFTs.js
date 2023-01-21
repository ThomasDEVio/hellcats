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

      if (wallet !== verified) {
        console.log("Wallets don't match on unstakeNFTs.js");
        console.log(wallet);
        console.log(verified);
        deleteCookie(wallet, { req, res });
        return res.status(500).json("Error");
      }

      if (wallet.length == 42) {
        let data = await unstakeNFTs(wallet, nft);
        if (data?.length == 0) {
          return res.status(200).json("Empty");
        } else {
          return res.status(200).json(data);
        }
      } else {
        return res.status(500).json("Error");
      }
    } catch (error) {
      console.log(error);
      return res.status(500).json("Error");
    }
  }


  async function unstakeIndividualNFT(wallet, name) {
    let nft;
    try {
      nft = await prisma.nfts.findMany({
        where: { name },
      });
    } catch (error) {
      console.log('Error on staking NFTS ',name, wallet)
      console.log(error)
    }
    if (nft[0]?.staked == false) {
      console.log("already unstaked");
      return "Already Unstaked";
    } else {
      let update = await prisma.nfts.update({
        where: { name },
        data: { staked: false, date_staked: undefined, points_balance: 0 },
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
        let nfts = await prisma.nfts.findMany({
          where: { wallet, staked: true },
        });

        Object.keys(nfts).forEach((key) => {
          let nft_name = nfts[key].name;
          unstakeIndividualNFT(wallet, nft_name);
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
