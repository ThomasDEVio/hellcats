import prisma from "../../../components/prisma";
const Moralis = require("moralis").default;

export default async function handle(req, res) {
  if (req.method === "GET") {
    res.status(500).json({ message: "GET request not allowed" });
  } else if (req.method === "POST") {
    let body = req.body;

    try {
      if (body?.nftTransfers?.length > 0) {
        let nftTransfers = body.nftTransfers[0];
        console.log(body)

      } else if (body?.nftApprovals?.length > 0) {
        console.log("Error on syncContractEvent, might be nothing but please check!");
        console.log(body?.nftApprovals);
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

