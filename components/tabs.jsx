import Link from "next/link";
import { withRouter } from "next/router";
import styles from "../styles/tabs.module.css";
import Image from "next/image";
import { Statsbox } from "../components/statsbox.jsx";
import { LatestItem } from "../components/LatestItem.jsx";
import { WalletItem } from "../components/WalletItem.jsx";
import { StakedItem } from "../components/StakedItem.jsx";
import { MarketplaceItem } from "../components/items.jsx";
import Search_icon from "../public/images/staking/search_icon.png";
import filter from "../public/images/staking/filter.png";
import sort from "../public/images/staking/sort.png";
import { useState, useEffect, useContext } from "react";
import { useMediaQuery } from "react-responsive";
import { WalletContext } from "../components/walletContext";

function Tabs({ router }) {
  const Desktop = useMediaQuery({ query: "(min-width: 1000px)" });
  const Mobile = useMediaQuery({ query: "(max-width: 999.9px)" });
  const [MobileMenuVisible, setMobileMenuVisible] = useState(false);

  const [showWallets, setShowWallets] = useState(false);
  const [fileNamesArray, setFileNamesArray] = useState([]);
  let WalletFromContext = useContext(WalletContext);
  let wallet = WalletFromContext.account;

  useEffect(() => {
    setFileNamesArray([])
  },[])
  useEffect(() => {
    fetch(
      process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/get-nfts?wallet=" + wallet
    )
      .then((response) => response.json())
      .then((data) => {
        if (Array.isArray(data)) {
          data.forEach((element, index) => {
            if (element.includes("HellHounds")) {
              let id = element.split("HellHounds ")[1];
              let image = process.env.NEXT_PUBLIC_PREFIX+"/images/hounds/" + id + ".webp";
              let name = "HELLHOUNDS " + id;

              setFileNamesArray((prevState) => [
                ...prevState,
                { image, name, id },
              ]);
            }
            if (element.includes("HellCat")) {
              let id = element.split("HellCat ")[1].replace("#","");
              let image = process.env.NEXT_PUBLIC_PREFIX+"/images/hellcats/" + id + ".webp";
              let name = "HELLCAT " + id;

              setFileNamesArray((prevState) => [
                ...prevState,
                { image, name, id },
              ]);
            }
            if (index === data.length - 1) {
              setShowWallets(true);
            }
          });
        }
      });
  }, [wallet]);

  var {
    query: { tab },
  } = router;
  let isTabDashboard = tab === "dashboard" || tab == null;
  let isTabWallet = tab === "wallet";
  let isTabStaked = tab === "staked";
  let isTabMarketplace = tab === "marketplace";
  let isTabPurchased = tab === "purchased";

  if (
    isTabDashboard === false &&
    isTabWallet === false &&
    isTabStaked === false &&
    isTabMarketplace === false &&
    isTabPurchased === false
  ) {
    isTabDashboard = true;
    router.push("?tab=dashboard");
  }

  function TabHeadLink(props) {
    function MobileMenuItemOnClicker(backend_name) {
      if (backend_name === "dashboard") {
        isTabDashboard = tab === "dashboard" || tab == null;
        router.push("?tab=dashboard");
        setMobileMenuVisible(false);
      }
      if (backend_name === "wallet") {
        isTabWallet = tab === "wallet";
        router.push("?tab=wallet");
        setMobileMenuVisible(false);
      }
      if (backend_name === "staked") {
        isTabStaked = tab === "staked";
        router.push("?tab=staked");
        setMobileMenuVisible(false);
      }
      if (backend_name === "marketplace") {
        isTabMarketplace = tab === "marketplace";
        router.push("?tab=marketplace");
        setMobileMenuVisible(false);
      }
      if (backend_name === "purchased") {
        isTabPurchased = tab === "purchased";
        router.push("?tab=purchased");
        setMobileMenuVisible(false);
      }
    }
    if (props.type === "desktop") {
      return (
        <div className={props.active || null}>
          <Link href={{ query: { tab: props.backend_name } }}>
            <a>
              <span>
                <Image
                  alt=""
                  width={20}
                  height={20}
                  src={`${process.env.NEXT_PUBLIC_PREFIX}/images/staking/${props.backend_name}.svg`}
                />
              </span>
              <h5>{props.user_friendly_name}</h5>
            </a>
          </Link>
        </div>
      );
    } else if (props.type === "mobile") {
      if (props.active) {
        return;
      }
      return (
        <div onClick={() => MobileMenuItemOnClicker(props.backend_name)}>
          <span>
            <Image
              alt=""
              width={25}
              height={25}
              src={`${process.env.NEXT_PUBLIC_PREFIX}/images/staking/${props.backend_name}.svg`}
            />
          </span>
          <h5>{props.user_friendly_name}</h5>
        </div>
      );
    } else if (props.type === "mobile_active") {
      return (
        <div onClick={() => setMobileMenuVisible(!MobileMenuVisible)}>
          <span>
            <Image
              alt=""
              width={25}
              height={25}
              src={`${process.env.NEXT_PUBLIC_PREFIX}/images/staking/${props.backend_name}.svg`}
            />
          </span>
          <h5>{props.user_friendly_name}</h5>
        </div>
      );
    }
  }

  function DesktopSidebar() {
    return (
      <div className={styles.tabContainer}>
        <div className={styles.tabHead}>
          <TabHeadLink
            type="desktop"
            active={`${isTabDashboard ? "activeTab" : ""}`}
            backend_name="dashboard"
            user_friendly_name="DASHBOARD"
          />
          <TabHeadLink
            type="desktop"
            active={`${isTabWallet ? "activeTab" : ""}`}
            backend_name="wallet"
            user_friendly_name="MY WALLET"
          />
          <TabHeadLink
            type="desktop"
            active={`${isTabStaked ? "activeTab" : ""}`}
            backend_name="staked"
            user_friendly_name="MY STAKED NFTS"
          />
          {/* <TabHeadLink
            type="desktop"
            active={`${isTabMarketplace ? "activeTab" : ""}`}
            backend_name="marketplace"
            user_friendly_name="MARKETPLACE"
          />
          <TabHeadLink
            type="desktop"
            active={`${isTabPurchased ? "activeTab" : ""}`}
            backend_name="purchased"
            user_friendly_name="PURCHASED ITEMS"
          /> */}
        </div>
        <div className={styles.tabBody}>
          {isTabDashboard && <Dashboard />}
          {isTabWallet && <Wallet />}
          {isTabStaked && <Staked />}
          {/* {isTabMarketplace && <Marketplace />}
            {isTabPurchased && <Purchased />} */}
        </div>
      </div>
    );
  }
  function MobileSidebar() {
    const contentClassname = MobileMenuVisible
      ? `${styles["MobileMenuVisible"]} ${styles.select}`
      : styles.select;

    return (
      <div className={styles.tabContainer}>
        <div className={contentClassname}>
          {isTabDashboard && (
            <TabHeadLink
              type="mobile_active"
              backend_name="dashboard"
              active={`${isTabStaked ? "activeTab" : ""}`}
              user_friendly_name="DASHBOARD"
            />
          )}
          {isTabWallet && (
            <TabHeadLink
              type="mobile_active"
              backend_name="wallet"
              active={`${isTabStaked ? "activeTab" : ""}`}
              user_friendly_name="MY WALLET"
            />
          )}
          {isTabStaked && (
            <TabHeadLink
              type="mobile_active"
              backend_name="staked"
              active={`${isTabStaked ? "activeTab" : ""}`}
              user_friendly_name="MY STAKED NFTS"
            />
          )}
          {/* {isTabMarketplace && (
            <TabHeadLink
              type="mobile_active"
              backend_name="marketplace"
              user_friendly_name="MARKETPLACE"
            />
          )}
          {isTabPurchased && (
            <TabHeadLink
              type="mobile_active"
              backend_name="purchased"
              user_friendly_name="PURCHASED ITEMS"
            />
          )} */}
          {MobileMenuVisible && (
            <>
              <TabHeadLink
                type="mobile"
                active={`${isTabDashboard ? "activeTab" : ""}`}
                backend_name="dashboard"
                user_friendly_name="DASHBOARD"
              />
              <TabHeadLink
                type="mobile"
                active={`${isTabWallet ? "activeTab" : ""}`}
                backend_name="wallet"
                user_friendly_name="MY WALLET"
              />
              <TabHeadLink
                type="mobile"
                active={`${isTabStaked ? "activeTab" : ""}`}
                backend_name="staked"
                user_friendly_name="MY STAKED NFTS"
              />
              {/* <TabHeadLink
                type="mobile"
                active={`${isTabMarketplace ? "activeTab" : ""}`}
                backend_name="marketplace"
                user_friendly_name="MARKETPLACE"
              />
              <TabHeadLink
                type="mobile"
                active={`${isTabPurchased ? "activeTab" : ""}`}
                backend_name="purchased"
                user_friendly_name="PURCHASED ITEMS"
              /> */}
            </>
          )}
        </div>

        <div className={styles.tabBody}>
          {isTabDashboard && <Dashboard />}
          {isTabWallet && <Wallet />}
          {isTabStaked && <Staked />}
          {isTabMarketplace && <Marketplace />}
          {isTabPurchased && <Purchased />}
        </div>
      </div>
    );
  }

  return (
    <>
      {Desktop && <DesktopSidebar />}
      {Mobile && <MobileSidebar />}
    </>
  );

  function Dashboard() {
    return (
      <div>
        <div className={styles.dashboardContainers}>
          <h5>ALL SYSTEM STATS</h5>
          <div className="statsboxContainer">
            <Statsbox title="TOTAL NFTS STAKED" value="x" suffix="%" />
            <Statsbox title="HellCats Staked" value="x" suffix="%" />
            <Statsbox title="HellHounds Staked" value="x" suffix="%" />
            <Statsbox title="Circulating Supply" value="x" suffix="TMT" />
          </div>
        </div>
        <div className={styles.dashboardContainers}>
          <h5>PERSONAL STATS</h5>
          <div className="statsboxContainer">
            <Statsbox title="Total $TMT earned daily" value="x" suffix="TMT" />
            <Statsbox title="Total $TMT earned" value="x" suffix="TMT" />
            <Statsbox title="Total $TMT spent" value="x" suffix="TMT" />
            <Statsbox title="Max TMT you can hold" value="x" suffix="TMT" />
          </div>
        </div>
        <div className={styles.dashboardContainers}>
          <h5>LATEST PURCHASED ITEMS</h5>
          <div className="statsboxContainer">
            <LatestItem
              img="temp1"
              title="HELLCAT #2345"
              subtitle="amount: 1 nft"
            />
            <LatestItem
              img="temp2"
              title="hellcat #2345"
              subtitle="amount: 1 nft"
            />
            <LatestItem
              img="temp3"
              title="kyojin wl spot"
              subtitle="amount: 2 wl spots"
            />
            <LatestItem
              img="temp4"
              title="hellcat #2345"
              subtitle="amount: 1 nft"
            />
          </div>
        </div>
      </div>
    );
  }
  function Wallet() {
    const [isWalletEmpty, setIsWalletEmpty] = useState(true);

    useEffect(() => {
      if(fileNamesArray.length > 0) {
        setIsWalletEmpty(false);
      }
    }, [isWalletEmpty]);

    function EmptyWallet() {
      return (
        <div className={styles.emptyWallet}>
          <h2>This wallet does not hold any hellcats!</h2>
          <h5>
            The staking system reserved exclusively for members of HellCats
            &amp; HellHounds. You can find your Cats &amp; Hounds on the
            following marketplaces:
          </h5>
          <button>BUY ON MAGIC EDEN</button>
        </div>
      );
    }
    return (
      <div>
        {isWalletEmpty ? (
          <EmptyWallet />
        ) : (
          <>
          <div>
            <h2>{fileNamesArray.length}</h2>
          </div>
          <div className="statsboxContainer statsboxContainerScrollable">
            {showWallets &&
              fileNamesArray.map((element, index) => {
                return (
                  <WalletItem
                    img={element.image}
                    title={element.name}
                    key={index}
                    subtitle="amount: 1 nft"
                  />
                );
              })}
            {/* <WalletItem img="temp1" title="HELLCAT #2345" subtitle="amount: 1 nft" />
        <WalletItem img="temp2" title="hellcat #2345" subtitle="amount: 1 nft" />
        <WalletItem img="temp3" title="kyojin wl spot" subtitle="amount: 2 wl spots" />
        <WalletItem img="temp2" title="hellcat #2345" subtitle="amount: 1 nft" />
        <WalletItem img="temp3" title="kyojin wl spot" subtitle="amount: 2 wl spots" />
        <WalletItem img="temp2" title="hellcat #2345" subtitle="amount: 1 nft" />
        <WalletItem img="temp3" title="kyojin wl spot" subtitle="amount: 2 wl spots" />
        <WalletItem img="temp2" title="hellcat #2345" subtitle="amount: 1 nft" />
        <WalletItem img="temp3" title="kyojin wl spot" subtitle="amount: 2 wl spots" />
        <WalletItem img="temp4" title="hellcat #2345" subtitle="amount: 1 nft" /> */}
          </div>
          </>
        )}
      </div>
    );
  }

  function Staked() {
    //staked nfts
    return (
      <div>
        <div className="statsboxContainer statsboxContainerScrollable">
          {/* <StakedItem
            img="temp2"
            title="HELLCAT #2345"
            subtitle="amount: 1 nft"
          />
          <StakedItem
            img="temp4"
            title="hellcat #2345"
            subtitle="amount: 1 nft"
          />
          <StakedItem
            img="temp3"
            title="kyojin wl spot"
            subtitle="amount: 2 wl spots"
          />
          <StakedItem
            img="temp1"
            title="hellcat #2345"
            subtitle="amount: 1 nft"
          /> */}
        </div>
      </div>
    );
  }
  function FilterContainer() {
    return (
      <div>
        <label>
          <input type="checkbox" value="NFTs" />
          <span></span>NFTs
        </label>
        <label>
          <input type="checkbox" value="Merchandise" />
          <span></span>Merchandise
        </label>
        <label>
          <input type="checkbox" value="Vouchers" />
          <span></span>Vouchers
        </label>
        <label>
          <input type="checkbox" value="Whitelist" />
          <span></span>Whitelist
        </label>
        <label>
          <input type="checkbox" value="Hellcoins" />
          <span></span>Hellcoins
        </label>
        <label>
          <input type="checkbox" value="Metaverse items" />
          <span></span>Metaverse items
        </label>
      </div>
    );
  }
  function Filter() {
    const [toggleFilter, setToggleFilter] = useState(false);
    function filterToggle(event) {
      event.preventDefault();
      if (toggleFilter) {
        setToggleFilter(false);
      } else {
        setToggleFilter(true);
      }
    }
    return (
      <span className={styles.FilterContainer}>
        <button onClick={(event) => filterToggle(event)}>
          <Image alt="" src={filter} />
          FILTER
        </button>
        {toggleFilter && <FilterContainer />}
      </span>
    );
  }
  function ReSort() {
    const [lowOrHighFirst, setLowOrHighFirst] = useState("low");
    const [buttonText, setButtonText] = useState("LOW TO HIGH");

    function sortFunc(event) {
      event.preventDefault();
      if (lowOrHighFirst === "low") {
        setLowOrHighFirst("high");
        setButtonText("HIGH TO LOW");
      } else {
        setLowOrHighFirst("low");
        setButtonText("LOW TO HIGH");
      }
    }
    return (
      <button onClick={(event) => sortFunc(event)}>
        <Image alt="" src={sort} />
        {buttonText}
      </button>
    );
  }
  function SearchFormStaking() {
    async function handleSearch(event) {
      console.log(event.target.value); //handle search logic here
    }
    return (
      <form className={styles.searchFormStaking} onChange={handleSearch}>
        <div>
          <input type="text" name="search" placeholder="SEARCH..." />
          <Image alt="" src={Search_icon} />
        </div>
        <div>
          <Filter />
          <ReSort />
        </div>
      </form>
    );
  }
  function Marketplace() {
    return (
      <div>
        <SearchFormStaking />
        <div className="statsboxContainer statsboxContainerScrollable">
          <MarketplaceItem
            img="temp4"
            type="auction"
            title="HELLCAT #2345"
            subtitle="amount: 1 nft"
          />
          <MarketplaceItem
            img="comic"
            type="buy_now"
            title="COMIC BOOK"
            subtitle="amount: 1 nft"
          />
          <MarketplaceItem
            img="temp1"
            type="raffle"
            title="kyojin wl spot"
            subtitle="amount: 2 wl spots"
          />
          <MarketplaceItem
            img="temp3"
            type="auction"
            title="hellcat #2345"
            subtitle="amount: 1 nft"
          />
        </div>
      </div>
    );
  }
  function Purchased() {
    return (
      <div>
        <SearchFormStaking />
        <div className="statsboxContainer statsboxContainerScrollable">
          <LatestItem
            img="temp3"
            title="HELLCAT #2345"
            subtitle="amount: 1 nft"
          />
          <LatestItem
            img="temp4"
            title="hellcat #2345"
            subtitle="amount: 1 nft"
          />
          <LatestItem
            img="temp1"
            title="kyojin wl spot"
            subtitle="amount: 2 wl spots"
          />
          <LatestItem
            img="temp2"
            title="hellcat #2345"
            subtitle="amount: 1 nft"
          />
        </div>
      </div>
    );
  }
}
export default withRouter(Tabs);
