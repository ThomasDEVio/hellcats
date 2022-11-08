import prisma from "../../components/prisma";

export default async function handle(req, res) {
  if (req.method === "GET") {
    var latest_hellcats = [],
      latest_hellhounds = [];
    try {
      var startTime = performance.now();
      latest_hellcats = await prisma.hellcats.findMany({
        take: 4,
        orderBy: [
          {
            id: "desc",
          },
        ],
        where: {
          owner: req.query.wallet,
        },
      });
      latest_hellhounds = await prisma.hellhounds.findMany({
        take: 4,
        orderBy: [
          {
            id: "desc",
          },
        ],
        where: {
          owner: req.query.wallet,
        },
      });

      var endTime = performance.now();
      let combined_latest = latest_hellcats.concat(latest_hellhounds);
      let totalTime = endTime - startTime;
      if (totalTime > 200) {
        console.log(`ServerSideProp for getLatestPurchases took ${totalTime} milliseconds ${req.query.wallet}`);
      }

      combined_latest = combined_latest.sort(function compareDates(a, b) {
        return Date.parse(new Date(a.latest_change)) - Date.parse(new Date(b.latest_change));
      });
      return res.status(200).json([combined_latest[0], combined_latest[1], combined_latest[2], combined_latest[3]]);
    } catch (error) {
      console.log(error);
      return res.status(200).json({ error: "Error" });
    }
  } else if (req.method === "POST") {
    res.status(201).send("POST");
  }
}
