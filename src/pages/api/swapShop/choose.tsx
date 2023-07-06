import { NextApiRequest, NextApiResponse } from "next";
//import a json file to use its data
import weights from "@/lib/swapShop/weights.json";
import getAvailableTokens  from "@/lib/swapShop/getAvailableTokens";
import Chance from 'chance';
const chance = new Chance();


export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const nftToSwap: number = parseInt(req.query.nft as string);
  if(!nftToSwap) return res.status(400).json({ error: "No nft provided" })
  const availableNfts = await getAvailableTokens();

  //we need to check if the nft is in the weights.json file
  //and get its weight
  //then we need to randomly find a similar weight, include a small random factor to receive a random weight
    //then we need to return the nft of that weight

    //if the nft is not in the weights.json file, we need to return a random nft
    //with a random weight

    const nftWeight = weights.find((nft) => nft.id == nftToSwap.toString())!;
    if(!nftWeight){
      //return a random nft from availableNfts
      const randomNft = availableNfts[Math.floor(Math.random() * availableNfts.length)];
      return res.status(200).json(randomNft);
    }
    //find the weight for each nft inside availableNfts, create a new array with the weights inside
    const availableNftsWeights = availableNfts.map((nft) => {
      const nftWeight = weights.find((weight) => weight.id == nft.toString())!;
      if(!nftWeight) {
        const randomWeight = chance.integer({ min: 1, max: 2500 });
        return { id: nft.toString() , weight: randomWeight.toString()  };
      }
      return nftWeight;
    });

    //split the availableNftsWeights array into two arrays, one with the weights and one with the ids
    const availableNftsWeightsIds = availableNftsWeights.map((nft) => nft.id);
    const availableNftsWeightsWeights = availableNftsWeights.map((nft) => parseInt(nft.weight));
    const chosenNft = chance.weighted(availableNftsWeightsIds, availableNftsWeightsWeights);


  res.status(200).json({chosenNft,availableNfts,availableNftsWeights});
}

