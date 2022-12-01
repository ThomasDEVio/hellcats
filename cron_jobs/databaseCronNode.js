var cron = require("node-cron");
const Moralis = require("moralis").default;
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const apiKey = "Fz97igCTqsl7bGw9BLrwy53Kd2j8V5nn0l5mu0fPyg41peZIIMfqkdNyKNV5mM70";
const hellcats_address = "0x09421f533497331e1075fdca2a16e9ce3f52312b";
const hellhounds_address = "0x895a23ebb9dae1abd34eaae2e11db3ee6233071a";
const chain = "0x89";
let unique_cats = [1041, 1124, 1719, 49, 417, 590, 1312, 1425, 1634, 1704, 1889, 2415];
let nft_not_found_error_counter = 0;
const fetch = (...args) => import("node-fetch").then(({ default: fetch }) => fetch(...args));

function sleep(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}
function hasNumber(myString) {
  return /\d/.test(myString);
}

async function addPointsToUsers() {
  try {
    var startTime = performance.now();
    const all_users_hellcats = await prisma.$queryRaw`SELECT DISTINCT owner FROM hellcats WHERE staked="1";`;
    const all_users_hellhounds = await prisma.$queryRaw`SELECT DISTINCT owner FROM hellhounds WHERE staked="1";`;

    for (let i = 0; i < all_users_hellcats.length; i++) {
      const user = all_users_hellcats[i];
      //get all staked cats for user
      const all_staked_cats = await prisma.hellcats.findMany({
        where: {
          owner: user.owner,
          staked: true,
        },
      });
      // for each nft add 3 points to users balance & tmt earned, if user not existing, add to DB
      for (let j = 0; j < all_staked_cats.length; j++) {
        let pointsToAdd = 6;
        const nft = all_staked_cats[j];

        if (unique_cats.includes(parseInt(nft.nft_metadata_number))) {
          pointsToAdd = pointsToAdd * 2;
        }

        const user_points = await prisma.users.findUnique({
          where: {
            wallet: user.owner,
          },
        });
        if (user_points) {

          const updatedUser = await prisma.users.update({
            where: {
              wallet: user.owner,
            },
            data: {
              current_balance:  { increment: pointsToAdd },
              total_tmt_earned:  { increment: pointsToAdd },
            },
          });
          if (!updatedUser) {
            console.log(`Error: User ${user.owner} points not updated!`);
          }
        } else {
          const newUser = await prisma.users.create({
            data: {
              wallet: user.owner,
              total_tmt_earned: pointsToAdd,
              total_tmt_spent: 0,
              current_balance: pointsToAdd,
            },
          });
          if (!newUser) {
            console.log(`Error: User ${user.owner} not added to DB!`);
          }
        }
      }
    }

    // do same for hellhounds
    for (let i = 0; i < all_users_hellhounds.length; i++) {
      const user = all_users_hellhounds[i];
      //get all staked cats for user
      const all_staked_hounds = await prisma.hellhounds.findMany({
        where: {
          owner: user.owner,
          staked: true,
        },
      });
      // for each nft add 3 points to users balance & tmt earned, if user not existing, add to DB
      for (let j = 0; j < all_staked_hounds.length; j++) {
        const nft = all_staked_hounds[j];
        let points_cap = 333;
        let pointsToAdd = 3;
        let unique_1of1 = "";
        if (hasNumber(nft.name) === false) {
          points_cap = points_cap * 2;
          pointsToAdd = pointsToAdd * 2;
          unique_1of1 = "unique_1of1";
        }
        const user_points = await prisma.users.findUnique({
          where: {
            wallet: user.owner,
          },
        });
        if (user_points) {
          const updatedUser = await prisma.users.update({
            where: {
              wallet: user.owner,
            },
            data: {
              current_balance:  { increment: pointsToAdd },
              total_tmt_earned:  { increment: pointsToAdd },
            },
          });
          if (!updatedUser) {
            console.log(`Error: User ${user.owner} points not updated!`);
          }
        } else {
          const newUser = await prisma.users.create({
            data: {
              wallet: user.owner,
              total_tmt_earned: pointsToAdd,
              total_tmt_spent: 0,
              current_balance: pointsToAdd,
            },
          });
          if (!newUser) {
            console.log(`User ${user.owner} not added to DB!`);
          }
        }
      }
    }
    var endTime = performance.now();
    console.log(`Adding points to users done! It took ${(endTime - startTime)/1000} seconds`);
    return true;
  } catch (error) {
    throw error;
  }
}

async function addPointsToNFTs() {
  try {
    var startTime = performance.now();
    const hellcats = await prisma.hellcats.findMany({ where: { staked: true } });
    const hellhounds = await prisma.hellhounds.findMany({ where: { staked: true } });

    for (let i = 0; i < hellcats.length; i++) {
      let points_cap = 666;
      let points_to_add = 6;
      let unique_1of1 = "";

      if (unique_cats.includes(parseInt(hellcats[i].name.match(/(\d+)/)[0]))) {
        // check if part of unique_cats
        points_cap = points_cap * 2;
        points_to_add = points_to_add * 2;
        unique_1of1 = "unique_1of1";
      }
      if (hellcats[i].points + 6 <= points_cap) {
        const updatedNFT = await prisma.hellcats.update({
          where: {
            token_id: hellcats[i].token_id,
          },
          data: {
            points: hellcats[i].points + points_to_add,
          },
        });
        if (!updatedNFT) {
          console.log(
            `ERROR: HellCat nr ${hellcats[i].token_id} ${unique_1of1} points not updated! from ${hellcats[i].points} to ${updatedNFT.points} owner: ${updatedNFT.owner}`
          );
        }
      }
    }
    for (let i = 0; i < hellhounds.length; i++) {
      let points_cap = 333;
      let points_to_add = 3;
      let unique_1of1 = "";
      if (hasNumber(hellhounds[i].name) === false) {
        points_cap = points_cap * 2;
        points_to_add = points_to_add * 2;
        unique_1of1 = "unique_1of1";
      }
      if (hellhounds[i].points + points_to_add <= points_cap) {
        const updatedNFT = await prisma.hellhounds.update({
          where: {
            token_id: hellhounds[i].token_id,
          },
          data: {
            points: hellhounds[i].points + points_to_add,
          },
        });
        if (!updatedNFT) {
          console.log(
            `ERROR: HellHound nr ${hellhounds[i].token_id} ${unique_1of1} points not updated! from ${hellhounds[i].points} to ${
              hellhounds[i].points + points_to_add
            } OWNER: ${updatedNFT.owner}`
          );
        }
      }
    }

    var endTime = performance.now();
    console.log(`Adding points to NFTs done! It took ${(endTime - startTime)/1000} seconds`);
    return true;
  } catch (error) {
    throw error;
  }
}

const startHellsSmallRefresh = async () => {
  await Moralis.start({
    apiKey,
  });
  let hellcats_count = await prisma.hellcats.findMany();
  let hellhounds_count = await prisma.hellhounds.findMany();

  await getAllMetadataFromACollectionSequentially(hellcats_address, hellcats_count.length, 2500);
  await getAllMetadataFromACollectionSequentially(hellhounds_address, hellhounds_count.length, 5000);
  const timeNow = new Date();
  console.log("Adding new nfts to DB! " + timeNow.toString());
  return;
};
const startHellsRefresh = async () => {
  await Moralis.start({
    apiKey,
  });
  await getAllMetadataFromACollectionSequentially(hellcats_address, 1, 2500);
  await getAllMetadataFromACollectionSequentially(hellhounds_address, 1, 5000);
  const timeNow = new Date();
  await sleep(1000);
  console.log("All collections refreshed and updated to database done! " + timeNow.toString());
  return;
};
async function getAllMetadataFromACollectionSequentially(address, start, end) {
  let sleepTime = 200;
  console.log(`${address} start: ${start} end: ${end}`);

  for (let i = start; i <= end; i++) {
    try {
      let full_response = await getNftMetadata(address, i);
      let data_response = full_response.data;
      let parsed_Metadata = JSON.parse(data_response.metadata);
      // console.log(`${data_response.name} token_id ${i} metadata received! Internal metadata name: ${parsed_Metadata.name}`)
      addToDatabase(address, data_response, parsed_Metadata);
    } catch (error) {
      await sleep(3000);
      if (error.message === "Cannot read properties of null (reading 'data')") {
        let which_collection;
        address === hellcats_address ? (which_collection = "Hellcats") : (which_collection = "Hellhounds");

        console.log(`${which_collection} ${i} not found trying to refresh metadata...`);
        await refreshMetadataForNFT(address, i, "uri");
        if (nft_not_found_error_counter > 2) {
          console.log(`Too many errors, stop, no more new NFTs in ${which_collection} to add to database, try again later `);
          nft_not_found_error_counter = 0;
          return false;
        }
      } else if (error.message === "[C0006] Request failed, Too Many Requests(429): Rate limit exceeded.") {
        console.log("Rate limit exceeded inside getAllMetadataFromACollectionSequentially, try again later");
        await sleep(sleepTime);
        console.log(sleepTime);
        sleepTime += 1000;
        i--;
      } else {
        if (error.message === "Cannot read properties of null (reading 'name')") {
          //error on reading metadata, must refresh
          await sleep(sleepTime);
          await refreshMetadataForNFT(address, i, "uri");
          await sleep(sleepTime);
          await refreshMetadataForNFT(address, i, "metadata");
          console.log(sleepTime);
          sleepTime += 1000;
          i--;
        } else {
          console.log(error.message);
        }
      }
    }
  }

  return true;
}
async function refreshMetadataForNFT(address, tokenId, flag) {
  let which_collection;
  address === hellcats_address ? (which_collection = "Hellcats") : (which_collection = "Hellhounds");
  await sleep(200);
  await Moralis.start({
    apiKey,
  });

  try {
    let response = await Moralis.EvmApi.nft.reSyncMetadata({
      address,
      chain,
      tokenId,
      flag,
      mode: "sync",
    });
    if (response.data.status) {
      console.log(`${which_collection} token_id ${tokenId} refreshed!`);
      console.log(response.data);
      console.log(flag);
    } else {
      console.log(response.data);
    }
  } catch (error) {
    if (error.message === "[C0006] Request failed, Not Found(404): Unknown error (no error info returned from API)") {
      console.log(`${which_collection} token_id ${tokenId} not minted yet!`);
      nft_not_found_error_counter++;
    } else if (error.message === "[C0006] Request failed, Too Many Requests(429): Rate limit exceeded.") {
      await sleep(3000);
      console.log("Rate limit exceeded inside refreshMetadataForNFT, try again later");
      refreshMetadataForNFT(address, tokenId, "uri");
    } else {
      console.log(error.message);
    }
  }
}
async function addToDatabase(address, data_response, parsed_Metadata) {
  let which_collection;
  address === hellcats_address ? (which_collection = "hellcats") : (which_collection = "hellhounds");
  let nft_metadata_number = "0";
  if(parsed_Metadata === null) return;
  try {
    if (which_collection === "hellcats") {
      nft_metadata_number = parsed_Metadata.name.split("HellCat ")[1].replace("#", "");
    }
    if (which_collection === "hellhounds") {
      nft_metadata_number = parsed_Metadata.image.split("/images/")[1].replace(".png", "");
    }
  } catch (error) {
    console.log("Error on parsing metadata, the intermittent error on Moralis API, try again later " + new Date().toString());
    console.log("this is parsed metadata below");
    console.log(parsed_Metadata);
    console.log(error);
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
    if (error.code === "P2002") {
      updateNFTinDatabase(which_collection, data_response, parsed_Metadata);
    } else {
      console.log("Could not add NFT to database" + ` ${which_collection} token_id ${data_response.token_id}`);
      console.log(error);
    }
  }
}
async function updateNFTinDatabase(which_collection, data_response, parsed_Metadata) {
  try {
    const nft = await prisma[which_collection].findUnique({
      where: {
        token_id: parseInt(data_response.token_id),
      },
    });
    if (
      nft.owner.toLowerCase() !== data_response.owner_of.toLowerCase() ||
      nft.name !== parsed_Metadata.name ||
      nft.image_link !== parsed_Metadata.image
    ) {
      if (nft.owner.toLowerCase() !== data_response.owner_of.toLowerCase()) {
        let from = nft.owner.toLowerCase();

        const findUser = await prisma.users.findUnique({
          where: { wallet: from },
        });
        if (findUser) {
          const decrementUser = await prisma.users.update({
            where: { wallet: from },
            data: { current_balance: { decrement: nft.points } },
          });
          if (decrementUser) {
            console.log("decremented user balance from: ", from, " by: ", nft.points, " points for NFT: ", nft.token_id);
          } else {
            console.log("error decrementing user balance");
          }
        } else {
          console.log("While updating NFT cannot decrement user, could not find user with wallet: ", from);
        }

        let token_id = parseInt(data_response.token_id);
        let to = data_response.owner_of.toLowerCase();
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
            name: parsed_Metadata.name,
            image_link: parsed_Metadata.image,
          },
        });
        if (update_nft) {
          console.log(
            `${which_collection} token_id ${data_response.token_id} points reset, unstaked and owner updated! Old owner: ${from} New owner: ${to}`
          );
        } else {
          console.log(`Failed to update NFT ${which_collection} ${token_id} from ${from} to ${to}`);
        }
      }
    }
  } catch (error) {
    console.log("error on line 169");
    console.log("Could not update NFT in database" + ` ${which_collection} token_id ${data_response.token_id}`);
    console.log(error);
  }
}
async function getNftMetadata(address, tokenId) {
  await sleep(200);
  return await Moralis.EvmApi.nft.getNFTMetadata({
    address,
    chain,
    tokenId,
  });
}

async function checkListedNFTs() {
  async function handleIndividualNFTlisting(which_collection, token_id, listedStatus) {
    if (listedStatus) {
      token_id = parseInt(token_id);
      let nft = await prisma[which_collection].findMany({
        where: { token_id },
      });

      if (!nft[0].staked) return; //if not staked, do nothing
      try {
        let decrementUser = await prisma.users.update({
          where: { wallet: nft[0].owner },
          data: { current_balance: { decrement: nft[0].points } },
        });

        if (decrementUser) {
          console.log("decremented user balance from: ", nft[0].owner, " by: ", nft[0].points);
        } else {
          console.log("error decrementing user balance");
        }
      } catch (error) {
        console.log(`user not found for ${nft[0].owner}`);
      }
      let update = await prisma[which_collection].update({
        where: { token_id: nft[0].token_id },
        data: { staked: false, date_staked: "" }, // points: 0
      });

      if (update) {
        console.log(`${which_collection} token_id ${token_id} points reset, unstaked!`);
      } else {
        console.log(`Failed to update NFT ${which_collection} ${token_id}`);
      }
    }
  }

  // hellcats listed
  const hellcats_listed = await fetch("https://planet.oneplanetnft.cloud/hc/listed-nfts/" + hellcats_address, {
    headers: { "PLANET-API-KEY": "zLKZdA6MQUWXfDwE" },
  }).then((result) => {
    return result.json();
  });

  Object.keys(hellcats_listed).forEach((key) => {
    if (hellcats_listed[key].listed) {
      handleIndividualNFTlisting("hellcats", hellcats_listed[key].tokenId, hellcats_listed[key].listed);
    }
  });

  await sleep(2000);

  // hellhounds listed
  const hellhounds_listed = await fetch("https://planet.oneplanetnft.cloud/hc/listed-nfts/" + hellhounds_address, {
    headers: { "PLANET-API-KEY": "zLKZdA6MQUWXfDwE" },
  }).then((result) => {
    return result.json();
  });

  Object.keys(hellhounds_listed).forEach((key) => {
    if (hellhounds_listed[key].listed) {
      handleIndividualNFTlisting("hellhounds", hellhounds_listed[key].tokenId, hellhounds_listed[key].listed);
    }
  });

  return true;
}
async function midnightJob() {
  const checkListed = await checkListedNFTs();
  if(checkListed){
    console.log("All NFTs are unstaked, starting midnight job");
  } else {
    console.log("Could not unstake all NFTs, try again later");
  }
  const addingPointsToNFTs = await addPointsToNFTs();
  const addingPointsToUsers = await addPointsToUsers();

  if (!addingPointsToNFTs && !addingPointsToUsers) {
    console.log("Midnight job FAILED ERROR!!!!!! points are not added to NFTs or users");
    console.log("addingPointsToNFTs: ", addingPointsToNFTs);
    console.log("addingPointsToUsers: ", addingPointsToUsers);
  }
}

cron.schedule("0 0 * * *", async () => {
  console.log("running a task every midnight");

  midnightJob()
    .then(() => {
      console.log("Midnight job done, added all points to NFTs and users " + new Date().toString());
    })
    .catch((error) => {
      console.log("error on midnight job");
      console.log(error);
    });
});

cron.schedule("0 12 * * *", () => {
  console.log("running a task every midday");
  startHellsRefresh();
});

cron.schedule("30 */4 * * *", () => {
  console.log("running a task every 4 hours");
  startHellsSmallRefresh();
});

console.log("databaseCronNode.js V6 has started!");