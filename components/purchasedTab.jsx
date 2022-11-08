
import { LatestItem } from "./LatestItem.jsx";
import SearchFormStaking from "./SearchFormStaking.jsx";


export default function PurchasedTab() {
    return (
      <div>
        <SearchFormStaking />
        <div className="statsboxContainer statsboxContainerScrollable">
          <LatestItem
            img="temp3.png"
            title="HELLCAT #2345"
            subtitle="amount: 1 nft"
          />
          <LatestItem
            img="temp4.png"
            title="hellcat #2345"
            subtitle="amount: 1 nft"
          />
          <LatestItem
            img="temp1.png"
            title="kyojin wl spot"
            subtitle="amount: 2 wl spots"
          />
          <LatestItem
            img="temp2.png"
            title="hellcat #2345"
            subtitle="amount: 1 nft"
          />
        </div>
      </div>
    );
  }