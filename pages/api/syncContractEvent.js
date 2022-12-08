import prisma from "../../components/prisma";
const Moralis = require("moralis").default;

export default async function handle(req, res) {
  if (req.method === "GET") {
    // let test_address_1 = "0x5686bc2b30ee6078df8e7727c08aebe96aea519a";
    // let test_address_2 = "0x3698ee3FdCF200154C646763c4Ca8719dB4eD3E7";
    // let test_address_3 = "0x3698ee3FdCF200154C646763c4Ca8dB4eD3E7";
    // updateNFT("hellhounds", test_address_1, test_address_2, "1");
    // updateNFT("hellhounds", test_address_2, test_address_1, "10");
    // updateNFT("hellhounds", test_address_2, test_address_1, "1");

    // res.status(200).json({ message: "GET request received" });
    res.status(500).json({ message: "GET request not allowed" });
  } else if (req.method === "POST") {
    let body = req.body;

    try {
      if (body?.nftTransfers?.length > 0) {
        let nftTransfers = body.nftTransfers[0];
        let which_collection;

        if (nftTransfers.contract === "0x895a23EBB9dAE1ABd34eAAE2e11DB3eE6233071A".toLowerCase()) {
          //hellhounds
          which_collection = "hellhounds";
        } else if (nftTransfers.contract === "0x09421f533497331e1075fdca2a16E9cE3f52312B".toLowerCase()) {
          //helcats
          which_collection = "hellcats";
        }

        if (nftTransfers.from === "0x0000000000000000000000000000000000000000") {
          mintNFT(which_collection, nftTransfers.to, nftTransfers.tokenId);
          return res.status(200).json({ success: "Success" });
        } else {
          updateNFT(which_collection, nftTransfers.from, nftTransfers.to, nftTransfers.tokenId, body.confirmed);
          return res.status(200).json({ success: "Success" });
        }
      } else if (body?.nftApprovals?.length > 0) {
        console.log(body?.nftApprovals);
        console.log(body.nftApprovals?.ERC721);
        console.log(body.nftApprovals?.ERC1155);
        console.log(body.nftApprovals?.ERC721[0]);
        console.log(body.nftApprovals?.ERC1155[0]);
        // console.log(body)
      }

      return res.status(200).json({ success: "Success" });
    } catch (error) {
      console.log(error);
    }
  }
}
function sleep(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function updateNFT(which_collection, from, to, token_id, confirmed) {
  from = from.toLowerCase();
  to = to.toLowerCase();
  let nft;
  try {
    let nftBasedOnTokenAndOwner;

    if (confirmed == true) {
      nftBasedOnTokenAndOwner = await prisma[which_collection].findMany({
        where: {
          token_id: parseInt(token_id),
        },
      });
    } else {
      nftBasedOnTokenAndOwner = await prisma[which_collection].findMany({
        where: {
          token_id: parseInt(token_id),
          owner: from,
        },
      });
    }
    if (nftBasedOnTokenAndOwner[0]) {
      nft = nftBasedOnTokenAndOwner[0];
    } else {
      console.log("Error NFT " + token_id + " not found in database or wrong owner " + from);
      return;
    }

    const findUser = await prisma.users.findUnique({
      where: { wallet: from },
    });
    if (findUser) {
      const decrementUser = await prisma.users.update({
        where: { wallet: from },
        data: { current_balance: { decrement: nft.points } },
      });
      if (decrementUser) {
        console.log("decremented user balance from: ", from, " by: ", nft.points);
      } else {
        console.log("error decrementing user balance");
      }
    } else {
      console.log("While updating NFT cannot decrement user, could not find user with wallet: ", from);
    }

    const update_nft = await prisma[which_collection].update({
      where: {
        token_id: parseInt(token_id),
      },
      data: {
        owner: to,
        staked: false,
        date_staked: undefined,
        points: 0,
        latest_change: new Date().getTime().toString(),
      },
    });
    if (update_nft) {
      console.log(`Updated NFT ${which_collection} ${token_id} from ${from} to ${to}`);
    } else {
      console.log(`Failed to update NFT ${which_collection} ${token_id} from ${from} to ${to}`);
    }
  } catch (error) {
    console.log("error on syncContractEvent");
    console.log(error);
  }
}

async function getNftMetadata(which_collection, tokenId) {
  let address;
  if (which_collection === "hellcats") {
    address = "0x09421f533497331e1075fdca2a16E9cE3f52312B";
  } else if (which_collection === "hellhounds") {
    address = "0x895a23EBB9dAE1ABd34eAAE2e11DB3eE6233071A";
  }
  return await Moralis.EvmApi.nft.getNFTMetadata({
    address,
    chain: "0x89",
    tokenId,
  });
}
async function mintNFT(which_collection, tokenId) {
  await sleep(100 * 1000); //wait 100 seconds for moralis to get the metadata
  try {
    let full_response = await getNftMetadata(which_collection, tokenId);
    let data_response = full_response.data;
    let parsed_Metadata = JSON.parse(data_response.metadata);
    console.log(`${data_response.name} token_id ${tokenId} metadata received, adding to database! Internal metadata name: ${parsed_Metadata.name}`);
    addToDatabase(which_collection, data_response, parsed_Metadata);
  } catch (error) {
    console.log("error on syncContractEvent mintNFT");
    console.log("token_id: ", tokenId);
    console.log(error);
  }
}

async function addToDatabase(which_collection, data_response, parsed_Metadata) {
  let nft_metadata_number = "0";

  if (which_collection === "hellcats") {
    nft_metadata_number = parsed_Metadata.name.split("HellCat ")[1].replace("#", "");
  }
  if (which_collection === "hellhounds") {
    nft_metadata_number = parsed_Metadata.image.split("/images/")[1].replace(".png", "");
  }
  try {
    const nft = await prisma[which_collection].create({
      data: {
        token_id: parseInt(data_response.token_id),
        name: parsed_Metadata.name,
        nft_metadata_number,
        latest_change: new Date().getTime().toString(),
        owner: data_response.owner_of.toLowerCase(),
        date_staked: "",
        staked: false,
        points: 0,
        image_link: parsed_Metadata.image,
      },
    });
    if (nft) {
      console.log(`${which_collection} token_id ${data_response.token_id} added to database!`);
    }
  } catch (error) {
    console.log("Could not add NFT to database" + ` ${which_collection} token_id ${data_response.token_id}`);
    console.log(error);
  }
}
