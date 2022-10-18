import Link from "next/link";
import { withRouter } from "next/router";
import styles from "../styles/tabs.module.css";
import Image from "next/image";
import { LatestItem } from "../components/LatestItem.jsx";
import { MarketplaceItem } from "../components/items.jsx";
import Search_icon from "../public/images/staking/search_icon.png";
import filter from "../public/images/staking/filter.png";
import sort from "../public/images/staking/sort.png";
import { useState} from "react";
import { useMediaQuery } from "react-responsive";

import DashboardTab from "./dashboardTab";
import WalletTab  from "./walletTab.jsx";
import StakedTab from "./stakedTab.jsx";

function Tabs({ router,props }) {
  const Desktop = useMediaQuery({ query: "(min-width: 1000px)" });
  const Mobile = useMediaQuery({ query: "(max-width: 999.9px)" });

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
    const setMobileMenuVisible = props.setMobileMenuVisible;
    const MobileMenuVisible = props.MobileMenuVisible;
    function MobileMenuItemOnClicker(backend_name) {
      if (backend_name === "dashboard") {
        isTabDashboard = tab === "dashboard" || tab == null;
        router.push("?tab=dashboard", undefined, { shallow: true });
      }
      if (backend_name === "wallet") {
        isTabWallet = tab === "wallet";
        router.push("?tab=wallet", undefined, { shallow: true });
      }
      if (backend_name === "staked") {
        isTabStaked = tab === "staked";
        router.push("?tab=staked", undefined, { shallow: true });
      }
      if (backend_name === "marketplace") {
        isTabMarketplace = tab === "marketplace";
        router.push("?tab=marketplace", undefined, { shallow: true });
      }
      if (backend_name === "purchased") {
        isTabPurchased = tab === "purchased";
        router.push("?tab=purchased", undefined, { shallow: true });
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
          {isTabDashboard && <DashboardTab props={props} />}
          {isTabWallet && <WalletTab />}
          {isTabStaked && <StakedTab />}
          {/* {isTabMarketplace && <Marketplace />}
            {isTabPurchased && <Purchased />} */}
        </div>
      </div>
    );
  }
  function MobileSite() {
    return (
      <div className={styles.tabContainer}>
        <MobileMenu />

        <div className={styles.tabBody}>
          {isTabDashboard && <DashboardTab props={props} />}
          {isTabWallet && <WalletTab />}
          {isTabStaked && <StakedTab />}
          {isTabMarketplace && <Marketplace />}
          {isTabPurchased && <Purchased />}
        </div>
      </div>
    );

    function MobileMenu(){
      const [MobileMenuVisible, setMobileMenuVisible] = useState(false);
      const contentClassname = MobileMenuVisible
        ? `${styles["MobileMenuVisible"]} ${styles.select}`
        : styles.select;
  
  
      return (
        <div className={contentClassname}>
          {isTabDashboard && (
            <TabHeadLink
              type="mobile_active"
              setMobileMenuVisible={setMobileMenuVisible}
              MobileMenuVisible={MobileMenuVisible}
              backend_name="dashboard"
              active={`${isTabStaked ? "activeTab" : ""}`}
              user_friendly_name="DASHBOARD"
            />
          )}
          {isTabWallet && (
            <TabHeadLink
              type="mobile_active"
              setMobileMenuVisible={setMobileMenuVisible}
              MobileMenuVisible={MobileMenuVisible}
              backend_name="wallet"
              active={`${isTabStaked ? "activeTab" : ""}`}
              user_friendly_name="MY WALLET"
            />
          )}
          {isTabStaked && (
            <TabHeadLink
              type="mobile_active"
              setMobileMenuVisible={setMobileMenuVisible}
              MobileMenuVisible={MobileMenuVisible}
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
      )
    }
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


  return (
    <>
      {Desktop && <DesktopSidebar />}
      {Mobile && <MobileSite />}
    </>
  );

}

export default withRouter(Tabs);
