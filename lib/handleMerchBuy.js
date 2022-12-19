import TransferUSDC from "./transferUSDC";
import router from "next/router";

export default async function handleMerchBuy(userFormData, props) {
  let usdcAmount = 55;
  const howManyItemsCanUserBuy = 2;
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
      wallet: props.props.wallet,
    }),
  })
    .then((response) => response.json())
    .then((response) => {
      let merchQuantity = parseInt(props.merchItemQuantity);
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
      title: props.props.item.title,
      size: props.merchItemSize,
    }),
  })
    .then((response) => response.json())
    .then((response) => {
      let merchQuantity = parseInt(props.merchItemQuantity);
      if (response.response < merchQuantity) {
        alert(`There are only ${response.response} items left in stock, please modify amount!`);
        throw new Error(`There are only ${response.response} items left in stock, please modify amount!`);
      }
    });

  let result = await TransferUSDC(0.01); //usdcAmount AFTER FINISHING TESTING

  if (result?.status === "pending") {
    // send unconfirmed order to API
    fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/buyMerchItem", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userFormData: { ...userFormData },
        props,
        transaction: result?.nftTx,
        status: "pending",
      }),
    })
      .then((response) => response.json())
      .then((response) => {
        handleResponse(response);
      })
      .catch((error) => {
        console.error("Error:", error);
      });

    result?.nftTx?.wait().then((tx) => {
      fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/buyMerchItem", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userFormData: { ...userFormData },
          props,
          transaction: tx,
          status: "confirmed",
        }),
      })
        .then((response) => response.json())
        .then((response) => {
          handleResponse(response);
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
      alert("Transaction pending please wait!");
    } else if (response.status === "warning") {
      alert(response.response);
    } else if (response.status === "order_completed") {
      alert("Transaction confirmed & successful! Thank you for your purchase!");
      router.reload(window.location.pathname);
    } else {
      console.log(response);
      alert("Error, please contact support on discord! " + response.response);
    }
  }
}
