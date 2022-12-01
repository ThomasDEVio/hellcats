import { ethers } from "ethers";

export default async function handle(req, res) {
  if (req.method === "GET") {
    let signedMessage = req.query.signedMessage;
    if (signedMessage.length < 100) return res.status(405).json({ error: "Empty sign" });
    const verified = ethers.utils.verifyMessage(process.env.NEXT_PUBLIC_SIGN_MESSAGE, signedMessage).toLocaleLowerCase();

    console.log("Logging in user: "+verified+" " + new Date().toString());
    return res.status(200).json({ verified });
  } else {
    return res.status(405).json({ error: "Method not allowed" });
  }
}
