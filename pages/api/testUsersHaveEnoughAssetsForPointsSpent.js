import prisma from "../../components/prisma";

//for each item in marketplace
//check how many of that item the user has and multiply by price
//add to total
//check if spent points is same as total

export default async function handle(req, res) {
  if (req.method === "GET") {
    const all_users = await prisma.users.findMany();

    const marketplaceItems = await prisma.marketplace.findMany();

    let errored_users = [];
    Object.keys(all_users).forEach(async (key) => {
      const user = all_users[key];
      const wallet = user.wallet;
      var points_they_have_spent = user.total_tmt_spent;
      var points_they_actually_spent = 0

      Object.keys(marketplaceItems).forEach(async (key) => {
        const item = marketplaceItems[key];
        const item_title = item.title;
        const item_currency = item.currency;
        const item_price = item.price;

        const raffle_data = JSON.parse(item.extra_details);
        const item_quantity = raffle_data[wallet]?.amount || 0;

        points_they_actually_spent +=  item_quantity * item_price;
      });

      let to_append = {
        wallet: wallet,
        points_they_have_spent,
        points_they_actually_spent: points_they_actually_spent,
      };
      if (points_they_have_spent !== points_they_actually_spent) {
        errored_users.push(to_append);
      }
    });

    // console.log(raffle_data)
    let response = errored_users;
    res.status(201).send(response);
  }
}
