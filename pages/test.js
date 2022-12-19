import TransferUSDC from "../lib/transferUSDC";
import handleMerchBuy from "../lib/handleMerchBuy";

export default function Home() {
  async function handleTransfer() {
    // alert("Trying to transfer 0.01 USDC, create order but unconfirmed");
    let result = await TransferUSDC(0.01);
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

const props = {}
  return (
    <div>
      <button onClick={handleTransfer} style={{ padding: "5px", border: "1px solid black" }}>
        universal transfer
      </button>
      <br />
      <button onClick={() => handleMerchBuy(userFormData,props)} style={{ padding: "5px", border: "1px solid black" }}>
        handleMerchBuy
      </button>
    </div>
  );
}
