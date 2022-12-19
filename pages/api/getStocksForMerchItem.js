import prisma from "../../components/prisma";

export default async function handle(req, res) {
  if (req.method === "POST") {
    const { title,size } = req.body;
    const itemMerchSizesFromDB = await prisma.marketplace.findUnique({
      where: { title },
    });
    let itemMerchSizesFromDBParsed = JSON.parse(itemMerchSizesFromDB.extra_details);
    return res.status(200).json({ response: itemMerchSizesFromDBParsed[size].amount });
  } else if (req.method === "GET") {
    let reply = "Not allowed";
    res.status(201).send(reply);
  }
}
