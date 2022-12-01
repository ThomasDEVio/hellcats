import prisma from "../components/prisma";
import sleep from "./sleep";

export default async function spendPointsForUser(wallet, pointsToSpend) {
  let totalPointsUserHasOnNfts = 0;
  //   console.log(wallet);
  //   console.log(pointsToSpend);

  const userInfo = await prisma.users.findUnique({
    where: { wallet },
  });
  if (!userInfo) return { response: "user not found" };
  const usersPointsPreSpend = userInfo?.current_balance; //also use in case of error

  if (usersPointsPreSpend < pointsToSpend) {
    return { response: "user doesnt have enough points" };
  }

  const hellcats = await prisma.hellcats.findMany({
    where: { owner: wallet },
    orderBy: { points: "desc" },
  });
  const hellhounds = await prisma.hellhounds.findMany({
    where: { owner: wallet },
    orderBy: { points: "desc" },
  });
  const userNfts = hellcats.concat(hellhounds).sort((a, b) => b.points - a.points);
  const userNftsBackup = userNfts; //just in case of error

  Object.keys(userNfts).forEach(async (key) => {
    totalPointsUserHasOnNfts += userNfts[key]?.points;
  });

  if (totalPointsUserHasOnNfts < pointsToSpend) {
    console.log(
      "user doesnt have enough points on nfts, probably was gifted points",
      wallet,
      " wants to spend " + pointsToSpend + " but only has " + totalPointsUserHasOnNfts + " on nfts"
    );
    // return false; some users have more points in balance than nfts, cause of gifting
  } else {
    let pointsLeftToSpend = pointsToSpend; //testing remove after
    let loop_counter = 0;

    while (pointsLeftToSpend > 0) {
      if (!userNfts[loop_counter]) loop_counter = 0;
      if (userNfts[loop_counter]?.points === 0) loop_counter = 0;
      userNfts[loop_counter].points -= 1;
      // console.log(`decrement item ${userNfts[loop_counter]?.name} by 1`);

      pointsLeftToSpend--;
      loop_counter++;
    }

    Object.keys(userNfts).forEach(async (key) => {
      let which_collection;
      if (userNfts[key].name.toLowerCase().search("cat") > 1) {
        which_collection = "hellcats";
      } else {
        which_collection = "hellhounds";
      }
      const updateNft = await prisma[which_collection].update({
        where: { id: userNfts[key].id },
        data: {
          points: userNfts[key].points,
        },
      });
      if (!updateNft) {
        console.log(`Error updating nft ${userNfts[key].name} for user ${wallet} insinde spendPoints`);
        revertPointsForNfts(userNftsBackup, wallet);
        return { response: `Error updating nft ${userNfts[key].name} for user ${wallet} insinde spendPoints` };
      }
    });
  }

  const decrementUser = await prisma.users.update({
    where: { wallet },
    data: {
      current_balance: { decrement: pointsToSpend },
      total_tmt_spent: { increment: pointsToSpend },
    },
  });

  if (decrementUser) {
    console.log("decremented user points by " + pointsToSpend);
    return { response: true };
  } else {
    revertPointsForUsers(wallet, usersPointsPreSpend);
    return { response: "error decrementing user points" };
  }
}

async function revertPointsForNfts(nfts, wallet) {
  console.log("reverting points for user " + wallet);
  const revertNFTsLoop = Object.keys(nfts).forEach(async (key) => {
    let which_collection;
    if (nfts[key].name.toLowerCase().search("cat") > 1) {
      which_collection = "hellcats";
    } else {
      which_collection = "hellhounds";
    }
    const updateNft = await prisma[which_collection].update({
      where: { id: nfts[key].id },
      data: {
        points: nfts[key].points,
      },
    });
    if (!updateNft) {
      return { response: `Error reverting nft ${nfts[key].name} for user ${wallet} insinde spendPoints` };
    }
  });
  console.log(`reverted points for NFTs owned by user ${wallet}`);
}

async function revertPointsForUsers(userInfo) {
  const revertUser = await prisma.users.update({
    where: { wallet: userInfo.wallet },
    data: {
      current_balance: userInfo.current_balance,
      total_tmt_spent: userInfo.total_tmt_spent,
    },
  });
  if (!revertUser) {
    console.log(`FATAL ERROR -- ERROR reverting user ${wallet} insinde spendPoints`);
    return { response: `reverted points for user ${wallet}` };
  }
  return { response: `reverted points for user ${wallet}` };
}
