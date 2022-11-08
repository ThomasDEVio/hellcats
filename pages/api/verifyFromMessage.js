//0xf513a92d51c6b57b6ceb60409905a229d25d24b714b93678d16f8886ffe6a273256b59b18672e702b16f8e70fc36b2552077a3cabcaf6009d9b7a657cee5531e1c
import { ethers } from "ethers";

export default async function handle(req, res) {
  console.log("verifyFromMessage");

  if (req.method === "GET") {
    let signedMessage = req.query.signedMessage;
    const verified = ethers.utils
      .verifyMessage(process.env.NEXT_PUBLIC_SIGN_MESSAGE, signedMessage)
      .toLocaleLowerCase();
    console.log(verified);
    return res.status(200).json({ verified });
  } else {
    return res.status(405).json({ error: "Method not allowed" });
  }
}
