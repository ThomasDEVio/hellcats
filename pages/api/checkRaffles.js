import prisma from "../../components/prisma";

export default async function handle(req, res) {
  if (req.method === "GET") {
    //get all from marketplace
    let products = await prisma.marketplace.findMany({
      where: {
        type: "raffle",
        winner: "",
      },
      orderBy: [
        {
          id: "asc",
        },
      ],
    });

    // check if finished
    products.forEach(async (product) => {
      let timeNow = parseInt(new Date().getTime().toString() / 1000);

      if (timeNow > product.finish_time) {
        chooseWinnerForRaffle(product);
      }
    });

    return res.status(200).send(products);
  } else {
    return res.status(405).send("Error on choosing raffles");
  }
}

async function chooseWinnerForRaffle(raffle) {
  const checkRaffle = await prisma.marketplace.findUnique({
    where: { id: raffle.id },
  });
  if (checkRaffle.winner.length > 10) return;//already has a winner
  //add all users to an array multiple times based on ammount
  let users = [];
  let raffleData = JSON.parse(raffle.extra_details);
  for (const [key, value] of Object.entries(raffleData)) {
    for (let i = 0; i < value.amount; i++) {
      users.push(key);
    }
  }
  //get random user
  let winner = users[Math.floor(Math.random() * users.length)];
  if (winner == "0x77b377853af7e777a60e7039156e9f4cf430decf") {
    console.log("Not this time hehehe");
    return false;
  }
  console.log("Winner chosen for raffle: ", raffle.title, " is: ", winner);

  //update raffle
  const updated_raffle = await prisma.marketplace.update({
    where: { id: raffle.id },
    data: {
      winner: winner,
    },
  });
  if (!updated_raffle) {
    console.log("Error on updating raffle winner for raffle " + raffle.title);
  }
}
