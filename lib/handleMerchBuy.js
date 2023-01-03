import TransferUSDC from "./transferUSDC";
import router from "next/router";

export default async function handleMerchBuy(userFormData, cart, wallet) {
  const merchItemQuantity = cart.reduce((accumulator, item) => accumulator + item.product.itemQuantity, 0);
  let usdcAmount = 55;
  const howManyItemsCanUserBuy = process.env.NEXT_PUBLIC_HOW_MANY_ITEMS_USER_CAN_BUY;
  if (userFormData.region === "asia") {
    usdcAmount = 55;
  } else if (userFormData.region === "europe") {
    usdcAmount = 40;
  } else if (userFormData.region === "america") {
    usdcAmount = 20;
  }

  //fetch count from getUsersMerchPurchasesCount   api make sure users can't buy more than 2 items
  await fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/getUsersMerchPurchasesAmount", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      wallet,
    }),
  })
    .then((response) => response.json())
    .then((response) => {
      let merchQuantity = parseInt(merchItemQuantity);
      if (response.response >= howManyItemsCanUserBuy || response.response + merchQuantity > howManyItemsCanUserBuy) {
        if (response.response == howManyItemsCanUserBuy) {
          alert(`You have already bought ${response.response} items, you can't buy anymore!`);
        } else if (response.response + merchQuantity > howManyItemsCanUserBuy) {
          alert(
            `You have already bought ${response.response} items, you can only buy ${
              howManyItemsCanUserBuy - response.response
            } more, please modify amount!`
          );
        }
        throw new Error(`You already bought ${howManyItemsCanUserBuy} items, you can't buy anymore!`);
      }
    });

  //fetch stocks from getStocksForMerchItem api make sure there are enough items in stock
  await fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/getStocksForMerchItem", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      cart
    }),
  })
    .then((response) => response.json())
    .then((response) => {
      if(Object.keys(response.response).length > 0){
        let responseString = "";
        Object.keys(response.response).forEach((key) => {
          responseString += response.response[key] + "\n";
        });
        responseString += "Please modify your cart!";
        alert(responseString);
        throw new Error("Not enough items in stock!");
      }
    });
  let result = await TransferUSDC(usdcAmount); 

  if (result?.status === "pending") {
    // send unconfirmed order to API
    fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/buyMerchItems", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userFormData: { ...userFormData },
        cart,
        transaction: result?.nftTx,
        status: "pending",
      }),
    })
      .then((response) => response.json())
      .then((response) => {
        console.log(response)
        console.log( handleResponse(response))
      })
      .catch((error) => {
        console.error("Error:", error);
      });

    result?.nftTx?.wait().then((tx) => {
      fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/buyMerchItems", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userFormData: { ...userFormData },
          cart,
          transaction: tx,
          status: "confirmed",
        }),
      })
        .then((response) => response.json())
        .then((response) => {
          return handleResponse(response);
        })
        .catch((error) => {
          console.error("Error:", error);
        });
    });
  } else {
    alert(result);
  }

  function handleResponse(response) {
    if (response.status === "succes") {
      console.log("payment started, transaction pending, please wait!")
      // alert("Transaction pending please wait!");
    } else if (response.status === "warning") {
      console.log("Warning, something is wrong!")
      console.log(response)
      // alert(response.response);
      return 'warning'
    } else if (response.status === "order_completed") {
      console.log('order completed, transaction confirmed, thank you for your purchase!')
      // alert("Transaction confirmed & successful! Thank you for your purchase!");
      return 'success!'
      // router.reload(window.location.pathname);
    } else {
      console.log(response);
      alert("Error, please contact support on discord! " + response.response);
    }
  }
}
