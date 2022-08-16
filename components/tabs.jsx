import Link from "next/link"
import { withRouter } from "next/router"
import styles from '../styles/tabs.module.css'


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
          <div selected={isTabDashboard}>
            <Link href={{ query: { tab: "dashboard" } }}>
              <a>DASHBOARD</a>
            </Link>
          </div>
          <div selected={isTabWallet}>
            <Link href={{ query: { tab: "wallet" } }}>
              <a>MY WALLET</a>
            </Link>
          </div>
          <div selected={isTabStaked}>
            <Link href={{ query: { tab: "staked" } }}>
              <a>MY STAKED NFTS</a>
            </Link>
          </div>
          <div selected={isTabMarketplace}>
            <Link href={{ query: { tab: "marketplace" } }}>
              <a>MARKETPLACE</a>
            </Link>
          </div>
          <div selected={isTabPurchased}>
            <Link href={{ query: { tab: "purchased" } }}>
              <a>PURCHASED ITEMS {isTabPurchased}</a>
            </Link>
          </div>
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
            <h1>Dashboard</h1>
        </div>
    )
}
function Wallet(){
    return (
        <div>
            <h1>Wallet</h1>
        </div>
    )
}
function Staked(){  //staked nfts
    return (
        <div>
            <h1>Staked</h1>
        </div>
    )
}
function Marketplace(){
    return (
        <div>
            <h1>Marketplace</h1>
        </div>
    )
}
function Purchased(){
    return (
        <div>
            <h1>Purchased</h1>
        </div>
    )
}