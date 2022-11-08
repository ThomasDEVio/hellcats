import prisma from "../../components/prisma";

export default async function handle(req, res) {
  if (req.method === "POST") {
    try {
      const modify = await prisma.users.update({
        where: { wallet: req.body.wallet },
        data: {
          total_tmt_earned: req.body.total_tmt_earned.toString(),
          current_balance: parseInt(req.body.current_balance),
        },
      });

      if (modify != undefined) {
        return res.status(200).json({ response: "modified" });
      } else {
        console.log("error on line 19 modify_points!");
        return res.status(200).json({ response: "failed" });
      }
    } catch (error) {
      console.log(error);
      return res.status(200).json({ response: "error" });
    }
  } else if (req.method === "GET") {
    res.status(201).send("GET");
  }
}
