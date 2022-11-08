import SearchFormStaking from "./SearchFormStaking.jsx";
import { MarketplaceItem } from "./items.jsx";
import styles from "../styles/marketplace.module.css";
import { useSearchDebounce } from "./useSearchDebounce.js";
import { useState, useEffect } from "react";

export default function MarketplaceTab() {
  const [lowOrHighFirst, setLowOrHighFirst] = useState("high");
  const [search, setSearch] = useSearchDebounce();

  useEffect(() => {
    console.log(search);
  }, [search]);

  return (
    <div>
      <SearchFormStaking
        setSearch={setSearch}
        lowOrHighFirst={lowOrHighFirst}
        setLowOrHighFirst={setLowOrHighFirst}
      />
      <div
        className={
          styles.marketPlaceStatsbox +
          " statsboxContainer statsboxContainerScrollable"
        }
      >
        <MarketplaceItem
          img="temp4.png"
          type="auction"
          title="HELLCAT #2345"
          subtitle="amount: 1 nft"
        />
        <MarketplaceItem
          img="comic.png"
          type="buy_now"
          title="COMIC BOOK"
          subtitle="amount: 1 nft"
        />
        <MarketplaceItem
          img="temp1.png"
          type="raffle"
          title="kyojin wl spot"
          subtitle="amount: 2 wl spots"
        />
        <MarketplaceItem
          img="temp3.png"
          type="auction"
          title="hellcat #2345"
          subtitle="amount: 1 nft"
        />
      </div>
    </div>
  );
}
