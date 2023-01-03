import { PrismaClient } from "@prisma/client";

export default async function handleRecalculateUserBalances(req, res) {
  if (req.method === "GET") {
    var startTime = performance.now();

    //get all users
    const prisma = new PrismaClient();
    const users = await prisma.users.findMany({
      select: {
        wallet: true,
        current_balance: true,
      },
    });

    //for each user, get all their NFTs both hellcats and hellhounds
    //for each NFT, get the points they have earned
    //add all points together for each user and compare to their current balance
    //if they are different, update their balance to the bigger amount of the two

    const usersWithUpdatedBalances = await Promise.all(
      users.map(async (user) => {
        const hellcats = await prisma.hellcats.findMany({
          where: {
            owner: user.wallet,
            staked: true,
          },
          select: {
            points: true,
          },
        });
        const hellhounds = await prisma.hellhounds.findMany({
          where: {
            owner: user.wallet,
            staked: true,
          },
          select: {
            points: true,
          },
        });
        const hellcatsPoints = hellcats.reduce((accumulator, item) => accumulator + item.points, 0);
        const hellhoundsPoints = hellhounds.reduce((accumulator, item) => accumulator + item.points, 0);
        const totalPoints = hellcatsPoints + hellhoundsPoints;
        if (totalPoints > user.current_balance) {
          const updatedUser = await prisma.users.update({
            where: {
              wallet: user.wallet,
            },
            data: {
              current_balance: totalPoints,
            },
          });
          return updatedUser;
        } else {
          return user;
        }
      })
    );
    var endTime = performance.now();
    let totalTime = endTime - startTime;
    console.log(`recalculate users took ${totalTime} milliseconds ` + new Date().toString());
    return res.status(200).json({ usersWithUpdatedBalances });
  }
}
