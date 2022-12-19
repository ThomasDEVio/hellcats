import prisma from "../../components/prisma";

export default async function handle(req, res) {
  if (req.method === "POST") {
    const { wallet } = req.body;
    console.log( req.body)
    const merchPurchased = await prisma.purchases.findMany({
      where: {
        owner: wallet,
        type: "merch",
      },
    });
    //foreach purchase found, add their amounts to merchPurchasedCount
    let merchPurchasedCount = 0;
    merchPurchased.forEach((purchase) => {
      merchPurchasedCount += parseInt(purchase.amount);
    });
    return res.status(200).json({ response: merchPurchasedCount });

  } else if (req.method === "GET") {
    let reply = "Not allowed";
    res.status(201).send(reply);
  }
}
