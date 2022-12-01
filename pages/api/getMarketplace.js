import prisma from "../../components/prisma";

export default async function handle(req, res) {
  if (req.method === "POST") {
    let order,
      filtered_array = [],
      options = req.body.options;

    if (options.lowOrHighFirst == "low") {
      order = "asc";
    } else {
      order = "desc";
    }
    let products = await prisma.marketplace.findMany({
      orderBy: [
        {
          price: order,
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

    try {
      if (options.filters) {
        const true_options = Object.keys(options.filters).filter(function (x) {
          return options.filters[x] !== false;
        });

        if (true_options.length > 0) {
          Object.keys(true_options).forEach((options_element) => {
            Object.keys(products).forEach((element) => {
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
        console.log("error on line 19 modify_points!");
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
