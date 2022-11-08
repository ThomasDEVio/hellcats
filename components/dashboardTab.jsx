import { useState, useContext, useEffect } from "react";
import styles from "../styles/tabs.module.css";
import { Statsbox } from "./statsbox";
import { LatestItem } from "./LatestItem";
import { WalletContext } from "./walletContext";
import { useMediaQuery } from "react-responsive";

export default function DashboardTab(props) {
  let WalletFromContext = useContext(WalletContext);
  let wallet = WalletFromContext.account;

  const Desktop = useMediaQuery({ query: "(min-width: 1000px)" });
  const Mobile = useMediaQuery({ query: "(max-width: 999.9px)" });

  const [hasLatestPurchase, setHasLatestPurchase] = useState(false);
  const [latestPurchases, setLatestPurchases] = useState([]);
  const [personalStats, setPersonalStats] = useState([]);

  useEffect(() => {
    if (wallet?.length === 42) {
      console.log("getLatestPurchases with wallet " + wallet);
      const controller = new AbortController();
      const signal = controller.signal;
      try {
        const getLatestPurchases = async () => {
          const response = await fetch(
            `${process.env.NEXT_PUBLIC_PREFIX}/api/getLatestPurchases?wallet=${wallet}`,
            { signal }
          );
          const data = await response.json();
          if (data[0]?.id > 0) {
            // console.log(data);
            setHasLatestPurchase(true);
            setLatestPurchases(data);
          } else {
            setHasLatestPurchase(false);
            setLatestPurchases([]);
          } //wallet doesn't have purchases
        };
        getLatestPurchases();
      } catch (error) {
        console.log(error);
      }
      return () => controller.abort();
    } else {
      setHasLatestPurchase(false);
    }
  }, [wallet]);

  useEffect(() => {
    if (wallet?.length === 42) {
      console.log("getPersonalStats with wallet " + wallet);
      const controller = new AbortController();
      const signal = controller.signal;
      try {
        const getPersonalStats = async () => {
          const response = await fetch(
            `${process.env.NEXT_PUBLIC_PREFIX}/api/getPersonalStats?wallet=${wallet}`,
            { signal }
          );
          const data = await response.json();
          if (data?.userData?.wallet > 20) {
            setPersonalStats(data);
          }
        };
        getPersonalStats();
      } catch (error) {
        console.log(error);
      }
      return () => controller.abort();
    } else {
      setPersonalStats([]);
    }
  }, [wallet]);

  function RecentPurchases() {
    return (
      <div className="statsboxContainer">
        {latestPurchases.map((element, index) => {
          if (element?.name) {
            let img_name;
            if (element.name.search("Cat") > 1) {
              img_name = "hellcats/" + element.nft_metadata_number + ".webp";
            }
            if (element.name.search("Hound") > 1) {
              img_name = "hounds/" + element.nft_metadata_number + ".webp";
            }
            return (
              <LatestItem
                key={index}
                img={img_name}
                title={element.name}
                subtitle="amount: 1 nft"
              />
            );
          }
        })}
      </div>
    );
  }
  function NoRecentPurchases() {
    return (
      <div className={styles.noRecentPurchases}>
        <p>No items to display. Wallet not connected or empty.</p>
      </div>
    );
  }
  let TMTEarnedDaily =
    personalStats?.userData?.TMTEarnedDaily === undefined
      ? "0"
      : personalStats?.userData?.TMTEarnedDaily;
  let TMTbalance =
    personalStats?.userData?.TMTbalance === undefined
      ? "0"
      : personalStats?.userData?.TMTbalance;
  let totalTMTSpent =
    personalStats?.userData?.totalTMTSpent === undefined
      ? "0"
      : personalStats?.userData?.totalTMTSpent;
  let maxTMTavailable =
    personalStats?.userData?.maxTMTAvailable === undefined
      ? "0"
      : personalStats?.userData?.maxTMTAvailable;

  return (
    <div>
      <div className={styles.dashboardContainers}>
        <h5>ALL SYSTEM STATS</h5>
        <div className="statsboxContainer">
          <Statsbox
            title="Total NFTs Staked"
            value={props.props.total_nfts_staked}
            suffix="%"
          />
          <Statsbox
            title="HellCats Staked"
            value={props.props.total_hellcats_staked}
            suffix="%"
          />
          <Statsbox
            title="HellHounds Staked"
            value={props.props.total_hellhounds_staked}
            suffix="%"
          />
          <Statsbox
            title="Circulating Supply"
            value={props.props.total_points_staked}
            suffix="$TMT"
          />
        </div>
      </div>
      <div className={styles.dashboardContainers}>
        <h5>PERSONAL STATS</h5>
        <div className="statsboxContainer">
          <Statsbox
            title="$TMT earned daily"
            value={TMTEarnedDaily}
            suffix="$TMT"
          />
          <Statsbox title="$TMT balance" value={TMTbalance} suffix="$TMT" />
          <Statsbox
            title="Total $TMT spent"
            value={totalTMTSpent}
            suffix="$TMT"
          />
          {Desktop && (
            <Statsbox
              title="Your Max $TMT"
              value={maxTMTavailable}
              suffix="$TMT"
              overlay="The amount of $TMT you can hold is capped by the # of NFTs you’ve staked. For every HellCat NFT staked, you can hold $666 TMT and for every HellHound NFT, 333 $TMT. If you hold 2 Cats and 2 Hounds, the max $TMT you can hold equals 1998 $TMT ( 666 * 2 + 333 * 2)"
            />
          )}
          {Mobile && (
            <Statsbox
              title="Your Max $TMT"
              value={maxTMTavailable}
              suffix="$TMT"
            />
          )}
        </div>
      </div>
      <div
        className={
          styles.dashboardContainers + " " + styles.latestPurchasesContainer
        }
      >
        <h5>LATEST PURCHASED ITEMS</h5>
        {hasLatestPurchase ? <RecentPurchases /> : <NoRecentPurchases />}
      </div>
    </div>
  );
}
