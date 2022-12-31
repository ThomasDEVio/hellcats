import TransferUSDC from "../lib/transferUSDC";
import handleMerchBuy from "../lib/handleMerchBuy";

export default function Home() {
  async function handleTransfer() {
    // alert("Trying to transfer 0.01 USDC, create order but unconfirmed");
    let result = await TransferUSDC(1);
    if (result?.status) {
      alert("Success, confirm order in database, based on ID or smth else " + result?.transactionHash);
    } else {
      console.log("Failed, delete order from database, restore stock, etc");
      console.log(result);
    }
  }

  const userFormData = {
    email: "email@yahoo.com",
    first_name: "first_name",
    last_name: "last_name",
    street_address: "street_address",
    town_city: "town_city",
    zip_code: "zip_code",
    country: "country",
    state_country: "state_country",
    region: "region",
  };

  let data = {
    props: {
      item: {
        id: 8,
        type: "merch",
        title: "HellCat Tshirt: Black",
        description: "- Heavyweight Tee\n- 100% cotton\n- Increased neck rib opening",
        image: "/all_merch/tshirt/cat_tshirt_black/1.webp",
        date: "1670783055",
        price: 666,
        ticket_cap: 3,
        currency: "tmt",
        extra_details: '{"S":{"amount":5},"M":{"amount":12},"L":{"amount":19},"XL":{"amount":10},"XXL":{"amount":2},"XXXL":{"amount":1}}',
        finish_time: "",
        winner: "",
      },
      userTotalTMT: 992674,
      userTotalTMTAfterPurchase: null,
      ShowCheckoutModal: true,
      totalPlayers: {
        S: {
          amount: 5,
        },
        M: {
          amount: 12,
        },
        L: {
          amount: 19,
        },
        XL: {
          amount: 10,
        },
        XXL: {
          amount: 2,
        },
        XXXL: {
          amount: 1,
        },
      },
      wallet: "0xC8DCfB261aD7AfC35b875134D35B83dc7a4DAE05",
      images_array: ["/all_merch/tshirt/cat_tshirt_black/1.webp"],
      typeFrontFriendly: "MERCH",
      pricePerTicket: 666,
      totalPlayersCount: 6,
      totalTicketsPurchased: 49,
      merchItemQuantity: "1",
      merchItemSize: "M",
      props: {
        item: {
          id: 8,
          type: "merch",
          title: "HellCat Tshirt: Black",
          description: "- Heavyweight Tee\n- 100% cotton\n- Increased neck rib opening",
          image: "/all_merch/tshirt/cat_tshirt_black/1.webp",
          date: "1670783055",
          price: 666,
          ticket_cap: 3,
          currency: "tmt",
          extra_details: '{"S":{"amount":5},"M":{"amount":12},"L":{"amount":19},"XL":{"amount":10},"XXL":{"amount":2},"XXXL":{"amount":1}}',
          finish_time: "",
          winner: "",
        },
      },
    },
    userTotalTMT: 992674,
    merchItemQuantity: "1",
    merchItemSize: "M",
  };
  const props = data;

  return (
    <div>
      <button onClick={handleTransfer} style={{ padding: "5px", border: "1px solid black" }}>
        universal transfer
      </button>
      <br />
      <button onClick={() => handleMerchBuy(userFormData, props)} style={{ padding: "5px", border: "1px solid black" }}>
        handleMerchBuy
      </button>
      <button onClick={() => handleMerchBuy(userFormData, props)} style={{ padding: "5px", border: "1px solid black" }}>
        canUserBuy?
      </button>
    </div>
  );
}
