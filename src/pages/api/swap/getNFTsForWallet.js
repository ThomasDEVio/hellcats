import Moralis from "moralis";
Moralis.start({
  apiKey: process.env.MORALIS_API_KEY,
});

export default async function handler(req, res) {
  const { wallet } = req.query;
  console.log(wallet);
  let response = await getNFTsForWallet(wallet);
  res.status(200).json(response);
}

async function getNFTsForWallet(wallet = "0xfd764d25767b6cded52805aad29e6677b7e68668") {
  try {
    const response = await Moralis.EvmApi.nft.getWalletNFTs({
      chain: "0x89",
      format: "decimal",
      limit: 100,
      tokenAddresses: ["0x09421f533497331e1075fdca2a16E9cE3f52312B", "0x895a23EBB9dAE1ABd34eAAE2e11DB3eE6233071A"],
      mediaItems: false,
      address: wallet,
    });

    console.log(response.raw);
    return response.raw;
  } catch (e) {
    console.error(e);
  }
}
