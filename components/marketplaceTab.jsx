import SearchFormStaking from "./SearchFormStaking.jsx";
import { MarketplaceItem } from "./items.jsx";
import styles from "../styles/marketplace.module.css";
import { useSearchDebounce } from "./useSearchDebounce.js";
import { useState, useEffect, useContext } from "react";
import { WalletContext } from "./walletContext";

export default function MarketplaceTab() {
  const [lowOrHighFirst, setLowOrHighFirst] = useState("newest");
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

    fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/getMarketplace", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ options: options }),
    })
      .then((response) => response.json())
      .then((data) => {
        setMarketplaceItems(data);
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
        {marketplaceItems?.response?.length > 0 ? (
          marketplaceItems.response.map((item, index) => {
            return <MarketplaceItem key={index} item={item} />;
          })
        ) : (
          <div className={styles.noItems}>No items found, please try again!</div>
        )}
      </div>
    </div>
  );
}
