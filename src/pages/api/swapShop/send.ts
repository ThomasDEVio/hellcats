import { NextApiRequest, NextApiResponse } from "next";
import sendNft from "@/lib/transferNFTserver";


export default async function handle(req: NextApiRequest, res: NextApiResponse) {
  const nftToSend = req.query.nftToSend as string;

  try {
    const senderResponse = await sendNft(nftToSend, "0x7d5Ff78E398A5008310726728E3fAa25C2774653");

    res.status(200).json(senderResponse);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
    return;
  }
}
