import Search_icon from "../public/images/staking/search_icon.png";
import filter from "../public/images/staking/filter.png";
import sort from "../public/images/staking/sort.png";
import Image from "next/image";
import styles from "../styles/tabs.module.css";
import { useEffect, useState } from "react";

// do the low to high/high to low resort function in the front end, no extra api call for that, for filter/text ok do api call

export default function SearchFormStaking(props) {
  const [toggleFilter, setToggleFilter] = useState(false);
  const setSearch = props?.setSearch;

  const lowOrHighFirst = props?.lowOrHighFirst;
  const setLowOrHighFirst = props?.setLowOrHighFirst;

  const filterCheckboxes = props?.filterCheckboxes;
  const setFilterCheckboxes = props?.setFilterCheckboxes; //aici e vb de filtre stocate

  const [buttonText, setButtonText] = useState("High to low");

  function Filter() {
    function filtersChanged(event) {
      setFilterCheckboxes((prevState) => ({
        filterCheckboxes: {
          ...prevState.filterCheckboxes, // keep all other key-value pairs
          [event.target.value]: event.target.checked, // update the value of specific key
        },
      }));
    }
    function FilterContainer() {
      let filtersArray = ["Raffle"];//when adding new items here test search function
      return (
        <form onChange={filtersChanged}>
          {filtersArray.map((filter) => {
            return (
              <label key={filter}>
                <input type="checkbox" value={filter} defaultChecked={filterCheckboxes.filterCheckboxes?.[filter]}/>
                <span></span>
                {filter}
              </label>
            );
          })}
        </form>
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
          <Image alt="" src={filter} width="16" height="16" />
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
    <div className={styles.searchFormStaking}>
      <div>
        <input type="text" name="search" placeholder="Search..." onChange={(e) => setSearch(e.target.value)} />
        <Image alt="" src={Search_icon} />
      </div>
      <div>
        <Filter />

        <button onClick={(event) => sortFunc(event)}>
          <Image alt="" src={sort} width="16" height="16" />
          {buttonText}
        </button>
      </div>
    </div>
  );
}
