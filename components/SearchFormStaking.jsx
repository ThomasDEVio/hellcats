import Search_icon from "../public/images/staking/search_icon.png";
import filter from "../public/images/staking/filter.png";
import sort from "../public/images/staking/sort.png";
import Image from "next/image";
import styles from "../styles/tabs.module.css";
import { useState} from "react";

// do the low to high/high to low resort function in the front end, no extra api call for that, for filter/text ok do api call

export default function SearchFormStaking(props) {
  const setSearch = props?.setSearch;
  const lowOrHighFirst = props?.lowOrHighFirst;
  const setLowOrHighFirst = props?.setLowOrHighFirst;
  const [buttonText, setButtonText] = useState("High to low");

  function Filter() {
    const [toggleFilter, setToggleFilter] = useState(false);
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
          Filter
        </button>
        {toggleFilter && <FilterContainer />}
      </span>
    );
  }


  function sortFunc(event) {
    event.preventDefault();
    if (lowOrHighFirst === "low") {
      setLowOrHighFirst("high");
      setButtonText("High to low");
    } else {
      setLowOrHighFirst("low");
      setButtonText("Low to high");
    }
  }



    return (
      <form className={styles.searchFormStaking}>
        <div>
          <input type="text" name="search" placeholder="Search..." onChange={(e) => setSearch(e.target.value)}/>
          <Image alt="" src={Search_icon} />
        </div>
        <div>
          <Filter />
          
          <button onClick={(event) => sortFunc(event)}>
            <Image alt="" src={sort} />
            {buttonText}
          </button>
        </div>
      </form>
    );
  }

