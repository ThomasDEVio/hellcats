import SearchFormStaking from "./SearchFormStaking.jsx";
import { LatestItem } from "./LatestItem.jsx";
import styles from "../styles/marketplace.module.css";
import { useSearchDebounce } from "./useSearchDebounce.js";
import { useState, useEffect, useContext } from "react";
import { WalletContext } from "./walletContext";

export default function MarketplaceTab() {
  const [lowOrHighFirst, setLowOrHighFirst] = useState("high");
  const [search, setSearch] = useSearchDebounce();
  const [filterCheckboxes, setFilterCheckboxes] = useState({});
  const [marketplaceItems, setMarketplaceItems] = useState({});
  let WalletFromContext = useContext(WalletContext);
  let wallet = WalletFromContext.account;

  //on any filters/text change, do api call
  useEffect(() => {
    let options = {
      searchText: search,
      filters: filterCheckboxes.filterCheckboxes,
      lowOrHighFirst: lowOrHighFirst,
    };
    const controller = new AbortController();
    const signal = controller.signal;
    fetch(`${process.env.NEXT_PUBLIC_PREFIX}/api/getLatestPurchases?wallet=${wallet}`, { signal })
      .then((response) => response.json())
      .then((data) => {
        console.log(data[0]);
        setMarketplaceItems(data[0]);
      });
  }, [search, lowOrHighFirst, filterCheckboxes, wallet]);
  return (
    <div>
      <SearchFormStaking
        setSearch={setSearch}
        lowOrHighFirst={lowOrHighFirst}
        setLowOrHighFirst={setLowOrHighFirst}
        filterCheckboxes={filterCheckboxes}
        setFilterCheckboxes={setFilterCheckboxes}
      />
      <div className={styles.marketPlaceStatsbox + " statsboxContainer statsboxContainerScrollable"}>
        {marketplaceItems?.length > 0 ? (
          marketplaceItems.map((item, index) => {
            let images_array = item.image.split(",");

            return <LatestItem key={index} img={images_array[0]} title={item.title} subtitle={"amount: "+item.amount+" "+item.type} />;
          })
        ) : (
          <div className={styles.noItems}>No items found, please try again!</div>
        )}
      </div>
    </div>
  );
}
