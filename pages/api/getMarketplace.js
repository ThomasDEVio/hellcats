import prisma from "../../components/prisma";

export default async function handle(req, res) {
  if (req.method === "POST") {
    let lowOrHighFirst,
      filtered_array = [],
      options = req.body.options,
      products;

    if (options.lowOrHighFirst == "low") {
      lowOrHighFirst = "asc";
    } else {
      lowOrHighFirst = "desc";
    }

    if (options.lowOrHighFirst == "newest") {
      //get unix timestamp for 7 days ago
      products = await prisma.marketplace.findMany({
        orderBy: [
          {
            date: "desc",
          },
        ],
        where: {
          OR: [
            {
              title: {
                contains: options.searchText,
              },
            },
            { type: { contains: options.searchText } },
          ],
        },
      });
    } else {
      products = await prisma.marketplace.findMany({
        orderBy: [
          {
            price: lowOrHighFirst,
          },
        ],
        where: {
          OR: [
            {
              title: {
                contains: options.searchText,
              },
            },
            { type: { contains: options.searchText } },
          ],
        },
      });
    }

    try {
      if (options.filters) {
        const true_options = Object.keys(options.filters).filter(function (x) {
          return options.filters[x] !== false;
        });

        if (true_options.length > 0) {
          Object.keys(true_options).forEach((options_element) => {
            Object.keys(products).forEach((element) => {
              if (true_options[options_element].toLowerCase() == "latest") {
                //get unix timestamp for 7 days ago
                let sevenDaysAgo = parseInt((new Date().getTime() - 7 * 24 * 60 * 60 * 1000) / 1000);
                if (products[element].date >= sevenDaysAgo) {
                  filtered_array.push(products[element]);
                  //if merch always show, but only if still in stock
                } else if (products[element].type == "merch") {
                  let item = products[element];
                  let itemsAvailableJson, itemsAvailable = 0;
                  try {
                    itemsAvailableJson = JSON.parse(item.tickets_bought);
                  } catch (error) {
                    console.log(item.title);
                    console.log(item.tickets_bought);
                    console.log(error);
                    return;
                  }
                  Object.keys(itemsAvailableJson).forEach(function (key) {
                    itemsAvailable += itemsAvailableJson[key].amount;
                  });
                  if(itemsAvailable > 0){
                    filtered_array.push(products[element]);
                  }
                }
              }
              if (products[element].type == true_options[options_element].toLowerCase()) {
                filtered_array.push(products[element]);
              }
            });
          });
          return res.status(200).json({ response: filtered_array });
        }
      }

      if (products != undefined) {
        return res.status(200).json({ response: products });
      } else {
        console.log("error on line 53 getMarketplace!");
        return res.status(200).json({ response: "failed" });
      }
    } catch (error) {
      console.log(error);
      return res.status(200).json({ response: "error" });
    }
  } else if (req.method === "GET") {
    res.status(500).send("Not allowed");
  }
}
