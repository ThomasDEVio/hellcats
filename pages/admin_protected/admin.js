import Link from "next/link";
import { withRouter } from "next/router";
import { Notify } from "notiflix/build/notiflix-notify-aio";
import { useState } from "react";

/* eslint-disable react/no-unstable-nested-components  */
function Tabs({ router, props }) {
  var {
    query: { tab },
  } = router;
  let isTabAdminHome = tab === "home" || tab == null;
  let isTabUpgrade = tab === "upgrade";
  let isTabRaffles = tab === "raffles";
  let isTabMarketplace = tab === "marketplace";
  let isTabPurchased = tab === "purchased";

  if (isTabAdminHome === false && isTabRaffles === false && isTabUpgrade === false && isTabMarketplace === false && isTabPurchased === false) {
    isTabAdminHome = true;
    router.push("?tab=home");
  }

  function TabHeadLink(props) {
    return (
      <div className={props.active || null}>
        <Link legacyBehavior href={{ query: { tab: props.name.toLowerCase() } }}>
          <a>
            <h5>{props.name}</h5>
          </a>
        </Link>
      </div>
    );
  }

  return (
    <>
      <div style={{ display: "flex", marginTop: "100px", justifyContent: "space-around" }}>
        <TabHeadLink active={`${isTabAdminHome ? "activeTab" : ""}`} name="Home" />
        <Link legacyBehavior href="/admin_protected/info">
          <a>
            <h5>info</h5>
          </a>
        </Link>
        <TabHeadLink active={`${isTabUpgrade ? "activeTab" : ""}`} name="Upgrade" />
        <TabHeadLink active={`${isTabRaffles ? "activeTab" : ""}`} name="Raffles" />
      </div>

      <div>
        {isTabAdminHome && <HomeTab props={props} />}
        {isTabUpgrade && <UpgradeTab />}
        {isTabRaffles && <RafflesTab />}
        {/* {isTabMarketplace && <MarketplaceTab />}
        {isTabPurchased && <PurchasedTab />} } */}
      </div>
    </>
  );
}

function HomeTab() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Home</h1>
      <h2>Add points</h2>
      <AddSpecialPoints />
      <br />
      <br />
      <AddPoints />
    </div>
  );
}

function UpgradeTab() {
  async function ManualHellcatUpgrade(tokenId) {
    let urlToPost = process.env.NEXT_PUBLIC_PREFIX + "/api/helpers/upgradeCatAdminManual";
    //make an input field that upon pressing button will send the tokenId by post to the url

    let response = await fetch(urlToPost, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        upgradeCatsArray: [
          {
            token_id: parseInt(tokenId),
          },
        ],
      }),
    });
    let data = await response.json();

    if (data) {
      alert("Successfully upgraded cat " + tokenId);
    } else {
      alert("Failed to upgrade cat " + tokenId);
    }
  }
  const [tokenIdToUpgrade, setTokenIdToUpgrade] = useState(0);

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Manual upgrade</h1>
      <form>
        <input
          type="text"
          placeholder="Enter tokenId"
          name="tokenId"
          minLength={1}
          maxLength={100}
          onChange={(event) => setTokenIdToUpgrade(event.target.value)}
          required
        />
        <button
          type="submit"
          onClick={() => {
            event.preventDefault();
            ManualHellcatUpgrade(tokenIdToUpgrade);
          }}
        >
          Upgrade
        </button>
      </form>
    </div>
  );
}

function UploadPage(props) {
  const [image, setImage] = useState(null);
  const [createObjectURL, setCreateObjectURL] = useState(null);

  const uploadToClient = (event) => {
    if (event.target.files && event.target.files[0]) {
      const i = event.target.files[0];

      setImage(i);
      setCreateObjectURL(URL.createObjectURL(i));
    }
  };

  const uploadToServer = async (event) => {
    const body = new FormData();
    body.append("file", image);
    const response = await fetch(process.env.NEXT_PUBLIC_PREFIX + "/api/file", {
      method: "POST",
      body,
    });
    console.log(await response.json())
  };

  return (
    <div>
      <div>
        <div style={{ maxWidth: "700px", textAlign:"center", margin:"auto" }}>
          <img src={createObjectURL} style={{ maxWidth: "100%" }}/>
        </div>
        <h4>Select Image</h4>
        <input type="file" name="myImage" onChange={uploadToClient} />
        <button className="btn btn-primary" type="submit" onClick={uploadToServer}>
          Upload
        </button>
      </div>
    </div>
  );
}

function RafflesTab() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Add raffles</h1>
      <UploadPage />
    </div>
  );
}

async function handleSubmitAddSpecial(event) {
  event.preventDefault();
  let wallet = event.target.wallet.value;
  let pointsToAdd = event.target.pointsToAdd.value;

  try {
    let dataToSend = {
      wallet,
      pointsToAdd,
    };
    const endpoint = process.env.NEXT_PUBLIC_PREFIX + "/api/helpers/modifySpecialPointsSecr";
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dataToSend),
    };
    const response = await fetch(endpoint, options);
    const result = await response.json();
    if (result.response == "failed" || result.response == "error") {
      Notify.warning("Failed to modify, maybe wrong wallet address or no NFTs owned by this wallet");
    } else {
      alert("Success! Refresh page to see changes.");
      event.target.wallet.value = "";
      event.target.pointsToAdd.value = "";
    }
  } catch (error) {
    Notify.warning("Error updating points");
    console.log(error);
  }
}
function AddSpecialPoints() {
  return (
    <form onSubmit={handleSubmitAddSpecial} style={{ textAlign: "center" }}>
      <label style={{ margin: "10px", display: "inline-block" }}>Add $TMT special bound points </label>
      <br />
      <input type="text" placeholder="Enter wallet" name="wallet" minLength={42} maxLength={42} required />
      <input type="number" placeholder="Special Points to add" name="pointsToAdd" min="0" step="1" required />
      <br />
      <br />
      <button type="submit" style={{ background: "#c0c0c0", color: "#fff", fontWeight: "bold", padding: "10px" }}>
        Add special points
      </button>
    </form>
  );
}
async function handleSubmitAdd(event) {
  event.preventDefault();
  let wallet = event.target.wallet.value;
  let pointsToAdd = event.target.pointsToAdd.value;

  try {
    let dataToSend = {
      wallet,
      pointsToAdd,
    };
    const endpoint = process.env.NEXT_PUBLIC_PREFIX + "/api/helpers/modifyPointsSecr";
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dataToSend),
    };
    const response = await fetch(endpoint, options);
    const result = await response.json();
    if (result.response == "failed" || result.response == "error") {
      Notify.warning("Failed to modify, maybe wrong wallet address or no NFTs owned by this wallet");
    } else {
      alert("Success! Refresh page to see changes.");
      event.target.wallet.value = "";
      event.target.pointsToAdd.value = "";
    }
  } catch (error) {
    Notify.warning("Error updating points");
    console.log(error);
  }
}
function AddPoints() {
  return (
    <form onSubmit={handleSubmitAdd} style={{ textAlign: "center" }}>
      <label style={{ margin: "10px", display: "inline-block" }}>Add $TMT normal points </label>
      <br />
      <input type="text" placeholder="Enter wallet" name="wallet" minLength={42} maxLength={42} required />
      <input type="number" placeholder="Normal Points to add" name="pointsToAdd" min="0" step="1" required />
      <br />
      <br />
      <button type="submit" style={{ background: "#c0c0c0", color: "#fff", fontWeight: "bold", padding: "10px" }}>
        Add normal points
      </button>
    </form>
  );
}
export default withRouter(Tabs);
