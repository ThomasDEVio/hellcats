import prisma from "../../components/prisma";
const Moralis = require("moralis").default;

export default async function handle(req, res) {
  if (req.method === "GET") {
    updateNFT(
      "hellhounds",
      "0x5686bc2b30ee6078df8e7727c8aebe96aea519a",
      "0x3698ee3FdCF200154C646763c4Ca8719dB4eD3E7".toLowerCase(),
      "1"
    );
    // res.status(200).json({message: "GET request received"})
    // res.status(500).json()
  } else if (req.method === "POST") {
    let body = req.body;

    try {
      if (body.confirmed == true) {
        if (body?.nftTransfers?.length > 0) {
          let nftTransfers = body.nftTransfers[0];
          let collection;

          if (nftTransfers.contract === "0x895a23EBB9dAE1ABd34eAAE2e11DB3eE6233071A".toLowerCase()) {
            //hellhounds
            collection = "hellhounds";
          } else if (nftTransfers.contract === "0x09421f533497331e1075fdca2a16E9cE3f52312B".toLowerCase()) {
            //helcats
            collection = "hellcats";
          }

          if (nftTransfers.from === "0x0000000000000000000000000000000000000000") {
            mintNFT(collection, nftTransfers.to, nftTransfers.tokenId);
            return res.status(200).json({ success: "Success" });
          } else {
            updateNFT(collection, nftTransfers.from, nftTransfers.to, nftTransfers.tokenId);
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

async function updateNFT(collection, from, to, token_id) {
  // subtract points from old owner here
  // find how many points the nft to be transfered has
  // subtract points from old owner

  try {
    const decrementUser = await prisma.users.update({
      where: { wallet },
      data: { current_balance: { decrement: points } },
    });
    if (decrementUser) {
      const updatedNFTownerResetPoints = await prisma[which_collection].update({
        where: {
          token_id: parseInt(data_response.token_id),
        },
        data: {
          owner: data_response.owner_of.toLowerCase(),
          latest_change: new Date().getTime().toString(),
          name: parsed_Metadata.name,
          image_link: parsed_Metadata.image,
          staked: false,
          points: 0,
        },
      });
      if (updatedNFTownerResetPoints) {
        console.log(
          `${which_collection} token_id ${data_response.token_id} points reset, unstaked and owner updated! Old owner: ${nft.owner} New owner: ${data_response.owner_of}`
        );
      }
    }

    const update_nft = await prisma[collection].update({
      where: {
        token_id: parseInt(token_id),
        // owner: from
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
      console.log(`Updated NFT ${collection} ${token_id} from ${from} to ${to}`);
    } else {
      console.log(`Failed to update NFT ${collection} ${token_id} from ${from} to ${to}`);
    }
  } catch (error) {
    console.log("error on syncContractEvent");
    console.log(error);
  }
}

async function getNftMetadata(collection, tokenId) {
  let address;
  if (collection === "hellcats") {
    address = "0x09421f533497331e1075fdca2a16E9cE3f52312B";
  } else if (collection === "hellhounds") {
    address = "0x895a23EBB9dAE1ABd34eAAE2e11DB3eE6233071A";
  }
  return await Moralis.EvmApi.nft.getNFTMetadata({
    address,
    chain: "0x89",
    tokenId,
  });
}
async function mintNFT(collection, tokenId) {
  await sleep(100 * 1000); //wait 100 seconds for moralis to get the metadata
  try {
    let full_response = await getNftMetadata(collection, tokenId);
    let data_response = full_response.data;
    let parsed_Metadata = JSON.parse(data_response.metadata);
    console.log(
      `${data_response.name} token_id ${i} metadata received, adding to database! Internal metadata name: ${parsed_Metadata.name}`
    );
    addToDatabase(address, data_response, parsed_Metadata);
  } catch (error) {
    console.log("error on syncContractEvent mintNFT");
    console.log("from: ", from);
    console.log("to: ", to);
    console.log("token_id: ", token_id);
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
