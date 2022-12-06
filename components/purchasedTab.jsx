import SearchFormStaking from "./SearchFormStaking.jsx";
import { LatestItem } from "./LatestItem.jsx";
import styles from "../styles/marketplace.module.css";
import { useSearchDebounce } from "./useSearchDebounce.js";
import { useState, useEffect, useContext } from "react";
import { WalletContext } from "./walletContext";

/* eslint-disable */


export default function MarketplaceTab() {
  const [lowOrHighFirst, setLowOrHighFirst] = useState("high");
  const [search, setSearch] = useSearchDebounce();
  const [filterCheckboxes, setFilterCheckboxes] = useState({});
  const [marketplaceItems, setMarketplaceItems] = useState({});
    const wallet = useContext(WalletContext).account
  const [marketplaceItemsCounter, setMarketplaceCounter] = useState([]);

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
        setMarketplaceItems(data[0]);
      });
  }, [search, lowOrHighFirst, filterCheckboxes, wallet]);

  //map them previously to rendering not inisde the jsx
  //find items we need to render
  // if we have an items multiple times, we need to render it only once and count the amount of times it appears

  useEffect(() => {
    if (marketplaceItems?.length > 0) {
      let array_of_items_and_amounts;

      console.log('before')
      console.log(marketplaceItems)
      console.log('after')
      
      marketplaceItems.map((item, index) => {
        let name = item.title;
        // console.log('for each item '+item.id)
        console.log(name+" found!")


        // array_of_items_and_amounts += 0; //plm ceva aicea cate iteme am
      });
    }else{
      console.log('no items')
    }
  }, [marketplaceItems,marketplaceItemsCounter]);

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
        {marketplaceItemsCounter?.length > 0 ? (
          marketplaceItemsCounter.map((item, index) => {
            let final_item=item.item;
            let name = final_item.title;
            let images_array = final_item?.image?.split(",");
            let itemamount = marketplaceItemsCounter[name]?.amount + 1;

            return <LatestItem key={index} img={images_array[0]} title={final_item.title} subtitle={"amount: " + itemamount + " " + final_item.type} />;
          })
        ) : (
          <div className={styles.noItems}>No items found, please try again!</div>
        )}
      </div>
    </div>
  );
}
