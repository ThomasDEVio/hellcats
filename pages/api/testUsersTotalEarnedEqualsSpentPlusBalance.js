import prisma from "../../components/prisma";

export default async function handle(req, res) {
  if (req.method === "GET") {
    const all_users = await prisma.users.findMany();

    const marketplaceItems = await prisma.marketplace.findMany();
    const hellcats = await prisma.hellcats.findMany();
    const hellhounds = await prisma.hellhounds.findMany();

    let errored_users = [];
    let filtered_errored_users = [];
    let users_with_total_earnings_under_balance = [];
    Object.keys(all_users).forEach(async (key) => {
      const user = all_users[key];
      const wallet = user.wallet;
      const points_they_have_earned = user.total_tmt_earned;
      const points_they_have_spent = user.total_tmt_spent;
      const points_current_balance = user.current_balance;

      let to_append = {
        wallet,
        points_they_have_earned,
        points_they_have_spent,
        points_current_balance,
      };
      if (parseInt(points_they_have_earned) !== points_they_have_spent + points_current_balance) {
        errored_users.push(to_append);
      }
    });

    //for each errored user
    // find out what is wrong
    // how many points have they actually spent?
    // how many points have they spent according to the db?
    // how many points have they earned? (check all their nfts, points the nfts have, points they should have)

    errored_users.forEach(async (element) => {
      const errored_users_wallet = element.wallet;
      const errored_users_points_they_have_earned = element.points_they_have_earned;
      const errored_users_points_they_have_spent = element.points_they_have_spent;
      const errored_users_points_current_balance = element.points_current_balance;

      //find out how many points they have actually spent
      const toAppendToUser = {
        wallet: errored_users_wallet,
      };
      let points_they_actually_spent = 0;
      Object.keys(marketplaceItems).forEach(async (key) => {
        const item = marketplaceItems[key];
        const item_title = item.title;
        const item_currency = item.currency;
        const item_price = item.price;

        const raffle_data = JSON.parse(item.extra_details);
        const item_quantity = raffle_data[errored_users_wallet]?.amount || 0;

        points_they_actually_spent += item_quantity * item_price;
      });

      if (errored_users_points_they_have_spent !== points_they_actually_spent) {
        (toAppendToUser.points_they_have_spent = errored_users_points_they_have_spent),
          (toAppendToUser.points_they_actually_spent = points_they_actually_spent);
      }

      if (errored_users_points_they_have_earned !== points_they_actually_spent + errored_users_points_current_balance) {
        toAppendToUser.points_they_have_earned = errored_users_points_they_have_earned;
        // toAppendToUser.points_they_have_earned_THREE_DIVISION = errored_users_points_they_have_earned % 3;
        toAppendToUser.points_they_SHOULD_HAVE_earned = points_they_actually_spent + errored_users_points_current_balance;
        toAppendToUser.points_they_have_balance = errored_users_points_current_balance;
        toAppendToUser.points_they_have_spent = errored_users_points_they_have_spent;
      }

      const users_hellcats = hellcats.filter((hellcat) => hellcat.owner === errored_users_wallet);
      const users_hellhounds = hellhounds.filter((hellhound) => hellhound.owner === errored_users_wallet);

      const hellcats_points = users_hellcats.reduce((a, b) => a + b.points, 0);
      const hellhounds_points = users_hellhounds.reduce((a, b) => a + b.points, 0);
      const total_balance_user_actually_has = hellcats_points + hellhounds_points;
      toAppendToUser.total_balance_user_actually_has = total_balance_user_actually_has;

      if (errored_users_points_they_have_earned < errored_users_points_current_balance) {
        users_with_total_earnings_under_balance.push(toAppendToUser);
      }

      // console.log(`Total points for user ${errored_users_wallet} is ${total_balance_user_actually_has}`);
      filtered_errored_users.push(toAppendToUser);
    });

    //find out which is wrong, earned or balance
    // earned cant really be known, since unstaked points are not spent
    // BUT it cant be under balance + spent and should be divisible by 3

    // let response = filtered_errored_users;
    let response = users_with_total_earnings_under_balance;

    res.status(201).send(response);
  }
}

// if points they have spent is different than actually spent, apply
