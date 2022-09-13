import Link from "next/link"
import { withRouter } from "next/router"
import styles from '../styles/tabs.module.css'
import Image from "next/image"
import {Statsbox} from "../components/statsbox.jsx"
import {LatestItem} from "../components/items.jsx"
import {WalletItem} from "../components/items.jsx"
import {StakedItem} from "../components/items.jsx"
import {MarketplaceItem} from "../components/items.jsx"
import Search_icon from "../public/images/staking/search_icon.png"
import filter from "../public/images/staking/filter.png"
import sort from "../public/images/staking/sort.png"
import { useState } from "react"

function TabHeadLink(props){
  return (
    <div className={props.active || null}>
      <Link href={{ query: { tab: props.backend_name } }}>
        <a>
          <span>
            <Image  alt="" width={20} height={20} src={`${process.env.NEXT_PUBLIC_PREFIX}/images/staking/${props.backend_name}.svg`} /> 
          </span>
          <h5>{props.user_friendly_name}</h5>
        </a>
      </Link>
    </div>
  )
}

function Tabs({router}){
    const {query : {tab}} = router
    const isTabDashboard = tab === "dashboard" || tab == null
    const isTabWallet = tab === "wallet"
    const isTabStaked = tab === "staked"
    const isTabMarketplace = tab === "marketplace"
    const isTabPurchased = tab === "purchased"

    return (
      <div className={styles.tabContainer}>
        <div className={styles.tabHead}>
          <TabHeadLink active={`${isTabDashboard ? "activeTab" : ""}`} backend_name="dashboard" user_friendly_name="DASHBOARD" />
          <TabHeadLink active={`${isTabWallet ? "activeTab" : ""}`} backend_name="wallet" user_friendly_name="MY WALLET" />
          <TabHeadLink active={`${isTabStaked ? "activeTab" : ""}`} backend_name="staked" user_friendly_name="MY STAKED NFTS" />
          <TabHeadLink active={`${isTabMarketplace ? "activeTab" : ""}`} backend_name="marketplace" user_friendly_name="MARKETPLACE" />
          <TabHeadLink active={`${isTabPurchased ? "activeTab" : ""}`} backend_name="purchased" user_friendly_name="PURCHASED ITEMS" />
        </div>
        <div className={styles.tabBody}>
          {isTabDashboard && <Dashboard />}
          {isTabWallet && <Wallet />}
          {isTabStaked && <Staked />}
          {isTabMarketplace && <Marketplace />}
          {isTabPurchased && <Purchased />}
        </div>
      </div>
    )
}

export default withRouter(Tabs)


function Dashboard(){
    return (
        <div>
        <div className={styles.dashboardContainers}>
            <h5>ALL SYSTEM STATS</h5>
              <div className='statsboxContainer'>
                <Statsbox title="TOTAL NFTS STAKED" value="x %" />
                <Statsbox title="HellCats Staked" value="x %" />
                <Statsbox title="HellHounds Staked" value="x %" />
                <Statsbox title="Circulating Supply" value="x TMT" />
              </div>
          </div>
          <div className={styles.dashboardContainers}>
            <h5>PERSONAL STATS</h5>
              <div className='statsboxContainer'>
                <Statsbox title="Total $TMT earned daily" value="x TMT" />
                <Statsbox title="Total $TMT earned" value="x TMT" />
                <Statsbox title="Total $TMT spent" value="x TMT" />
                <Statsbox title="Max TMT you can hold" value="x TMT" />
              </div>
          </div>
          <div className={styles.dashboardContainers}>
            <h5>LATEST PURCHASED ITEMS</h5>
            <div className='statsboxContainer'>
              <LatestItem img="temp1" title="HELLCAT #2345" subtitle="amount: 1 nft" />
              <LatestItem img="temp2" title="hellcat #2345" subtitle="amount: 1 nft" />
              <LatestItem img="temp3" title="kyojin wl spot" subtitle="amount: 2 wl spots" />
              <LatestItem img="temp4" title="hellcat #2345" subtitle="amount: 1 nft" />
            </div>
          </div>
        </div>
    )
}
function Wallet(){
  let random = Math.floor(Math.random() * 10);

  function EmptyWallet(){
    return (
      <div className={styles.emptyWallet}>
        <h2>This wallet does not hold any hellcats!</h2>
        <h5>The staking system reserved exclusively for members of HellCats &amp; HellHounds.
You can find your Cats &amp; Hounds on the following marketplaces:</h5>
        <button>BUY ON MAGIC EDEN</button>
      </div>
    )
  }
  return (
      <div>
        {random <= 2 ? 

        <EmptyWallet /> 
        : 
        <div className='statsboxContainer statsboxContainerScrollable'>
          <WalletItem img="temp1" title="HELLCAT #2345" subtitle="amount: 1 nft" />
          <WalletItem img="temp2" title="hellcat #2345" subtitle="amount: 1 nft" />
          <WalletItem img="temp3" title="kyojin wl spot" subtitle="amount: 2 wl spots" />
          <WalletItem img="temp2" title="hellcat #2345" subtitle="amount: 1 nft" />
          <WalletItem img="temp3" title="kyojin wl spot" subtitle="amount: 2 wl spots" />
          <WalletItem img="temp2" title="hellcat #2345" subtitle="amount: 1 nft" />
          <WalletItem img="temp3" title="kyojin wl spot" subtitle="amount: 2 wl spots" />
          <WalletItem img="temp2" title="hellcat #2345" subtitle="amount: 1 nft" />
          <WalletItem img="temp3" title="kyojin wl spot" subtitle="amount: 2 wl spots" />
          <WalletItem img="temp4" title="hellcat #2345" subtitle="amount: 1 nft" />
        </div>}
        
      </div>
  )
}

function Staked(){  //staked nfts
    return (
      <div>
        <div className='statsboxContainer statsboxContainerScrollable'>
          <StakedItem img="temp2" title="HELLCAT #2345" subtitle="amount: 1 nft" />
          <StakedItem img="temp4" title="hellcat #2345" subtitle="amount: 1 nft" />
          <StakedItem img="temp3" title="kyojin wl spot" subtitle="amount: 2 wl spots" />
          <StakedItem img="temp1" title="hellcat #2345" subtitle="amount: 1 nft" />
        </div>
      </div>
    )
}
function FilterContainer(){
  return (
    <div>
      <label><input type="checkbox" value='NFTs'/><span></span>NFTs</label>
      <label><input type="checkbox" value='Merchandise'/><span></span>Merchandise</label>
      <label><input type="checkbox" value='Vouchers'/><span></span>Vouchers</label>
      <label><input type="checkbox" value='Whitelist'/><span></span>Whitelist</label>
      <label><input type="checkbox" value='Hellcoins'/><span></span>Hellcoins</label>
      <label><input type="checkbox" value='Metaverse items'/><span></span>Metaverse items</label>
    </div>
  )
}
function Filter(){
  const [toggleFilter, setToggleFilter] = useState(false);
  function filterToggle(event){
    event.preventDefault()
    if(toggleFilter){
      setToggleFilter(false)
    }else{
      setToggleFilter(true)
    }
  }
  return (
    <span className={styles.FilterContainer}>
      <button onClick={(event)=>filterToggle(event)}><Image alt="" src={filter}/>FILTER</button>
      {toggleFilter && <FilterContainer />}
    </span>
  )
}
function ReSort(){
  const [lowOrHighFirst, setLowOrHighFirst] = useState("low");
  const [buttonText, setButtonText] = useState("LOW TO HIGH");

  function sortFunc(event){
    event.preventDefault();
    if(lowOrHighFirst === "low"){
      setLowOrHighFirst("high");
      setButtonText("HIGH TO LOW");
    }else{
      setLowOrHighFirst("low");
      setButtonText("LOW TO HIGH");
    }
  }
  return (
    <button onClick={(event)=>sortFunc(event)}><Image alt="" src={sort}/>{buttonText}</button>
  )
}
function SearchFormStaking(){
  async function handleSearch(event){
    console.log(event.target.value) //handle search logic here
  }
  return(
    <form className={styles.searchFormStaking} onChange={handleSearch} >
      <div>
        <input type='text' name='search' placeholder="SEARCH..." />
        <Image alt="" src={Search_icon} />
      </div>
      <div>
        <Filter />
        <ReSort/>
      </div>
    </form>
  )
}
function Marketplace(){
    return (
      <div>
        <SearchFormStaking />
        <div className='statsboxContainer statsboxContainerScrollable'>
          <MarketplaceItem img="temp4" type="auction" title="HELLCAT #2345" subtitle="amount: 1 nft" />
          <MarketplaceItem img="temp2" type="buy_now" title="hellcat #2345" subtitle="amount: 1 nft" />
          <MarketplaceItem img="temp1" type="raffle"  title="kyojin wl spot" subtitle="amount: 2 wl spots" />
          <MarketplaceItem img="temp3" type="auction" title="hellcat #2345" subtitle="amount: 1 nft" />
        </div>
      </div>
    )
}
function Purchased(){
    return (
      <div>
      <SearchFormStaking />
        <div className='statsboxContainer statsboxContainerScrollable'>
          <LatestItem img="temp3" title="HELLCAT #2345" subtitle="amount: 1 nft" />
          <LatestItem img="temp4" title="hellcat #2345" subtitle="amount: 1 nft" />
          <LatestItem img="temp1" title="kyojin wl spot" subtitle="amount: 2 wl spots" />
          <LatestItem img="temp2" title="hellcat #2345" subtitle="amount: 1 nft" />
        </div>
      </div>
    )
}