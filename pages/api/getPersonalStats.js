import prisma from "../../components/prisma";

export default async function handle(req, res) {
  if (req.method === "GET") {
    try {
      let wallet = req.query.wallet.toLowerCase();
      let balance = req.query.onlyBalance;

      if (wallet.length == 42) {
        var startTime = performance.now();
        if (balance == "true") {
          const user = await prisma.users.findUnique({
            where: { wallet: wallet },
          });
          return res.status(200).json(user?.current_balance || 0);
        }
        let data = await getPersonalDataForWallet(wallet);
        var endTime = performance.now();

        let totalTime = endTime - startTime;
        if (totalTime > 200) {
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

  function hasNumber(myString) {
    return /\d/.test(myString);
  }

  async function getPersonalDataForWallet(wallet) {
    let unique_cats = [1041, 1124, 1719, 49, 417, 590, 1312, 1425, 1634, 1704, 1889, 2415];
    let TMTEarnedDaily = 0;
    let maxTMTcapForUser = 0;

    const total_hellcats = await prisma.hellcats.findMany({
      where: { owner: wallet, staked: true },
    });
    const total_hellhounds = await prisma.hellhounds.findMany({
      where: { owner: wallet, staked: true },
    });

    Object.keys(total_hellcats).forEach((key) => {
      TMTEarnedDaily += 6;
      maxTMTcapForUser += 666;

      let cat_number = total_hellcats[key].name.match(/(\d+)/)[0];
      if (unique_cats.includes(parseInt(cat_number))) {
        TMTEarnedDaily += 6;
        maxTMTcapForUser += 666;
      }
    });
    Object.keys(total_hellhounds).forEach((key) => {
      if (hasNumber(total_hellhounds[key].name) === false) {
        TMTEarnedDaily += 3;
        maxTMTcapForUser += 333;
      }
      TMTEarnedDaily += 3;
      maxTMTcapForUser += 333;
    });

    const user = await prisma.users.findUnique({
      where: { wallet: wallet },
    });

    if(user){
      let userData = {
        wallet: wallet,
        TMTbalance: user?.current_balance,
        TMTEarnedDaily: TMTEarnedDaily,
        totalTMTSpent: user?.total_tmt_spent,
        maxTMTAvailable: maxTMTcapForUser,
      };
  
      return { userData };
    }else{
      if (process.env.NEXT_PUBLIC_BUILD_ENVIRONMENT === "development") console.log('user not found');
      return { userData: null };
    }
  }
}
