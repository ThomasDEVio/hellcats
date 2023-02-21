import prisma from "../../components/prisma";

export default async function handle(req, res) {
  if (req.method === "GET") {
    try {
      let wallet = req.query.wallet.toLowerCase();
      let balance = req.query.onlyBalance;

      if (wallet.length == 42) {
        var startTime = performance.now();
        if (balance == "true") {
          const statsForWallet = await prisma.nfts.aggregate({
            where: { wallet },
            _sum: { points_balance: true },
          });
      
          return res.status(200).json(statsForWallet?._sum?.points_balance || 0);
        }
        let data = await getPersonalDataForWallet(wallet);
        var endTime = performance.now();

        let totalTime = endTime - startTime;
        if (totalTime > 100) {
          console.log(`ServerSideProp for getPersonalStats took ${totalTime} milliseconds ${req.query.wallet}`);
        }

        if (data?.length == 0) {
          return res.status(200).json("Empty");
        } else {
          return res.status(200).json(data);
        }
      } else {
        return res.status(200).json("Wrong wallet length " + wallet);
      }
    } catch (error) {
      console.log(error);
      return res.status(200).json(error);
    }
  } else if (req.method === "POST") {
    res.status(201).send("POST");
  }

  async function getPersonalDataForWallet(wallet) {
    const statsForWallet = await prisma.nfts.aggregate({
      where: { wallet },
      _sum: { points_balance: true},
    });
    const statsForStaked = await prisma.nfts.aggregate({
      where: { wallet, staked: true },
      _sum: { points_per_period: true, points_cap: true },
    });

    if (statsForWallet) {
      const pointsBurnedForWallet = await prisma.burned.findUnique({
        where: {
          wallet: wallet,
        },
        select: {
          points_burned: true,
        },
      });
      let userData = {
        wallet: wallet,
        TMTbalance: statsForWallet._sum.points_balance,
        TMTEarnedDaily: statsForStaked._sum.points_per_period,
        totalTMTBurned: pointsBurnedForWallet.points_burned,
        maxTMTAvailable: statsForStaked._sum.points_cap,
      };

      return { userData };
    } else {
      if (process.env.NEXT_PUBLIC_BUILD_ENVIRONMENT === "development") console.log("user not found");
      return { userData: null };
    }
  }
}
