import styles from "../styles/Upgrade.module.css";
import Image from "next/image";

export function CatsList(props) {
  let { originalCatsArray,setOriginalCatsArray } = props;
  return (
    <>
      {originalCatsArray.length > 0 ? (
        <CatsListLoop catsArray={originalCatsArray} setCatsArray={setOriginalCatsArray} />
      ) : (
        <div className={styles.noContent}>
          <h2 className={styles.emptyWallet}>THIS WALLET DOES NOT HOLD ANY CATS FOR UPGRADE</h2>
          <div className={styles.findCats}>
            <h5 className={styles.findCatsText}>
              You can find your HellCats on <b>OnePlanet</b>
            </h5>
            <a
              href="https://www.oneplanetnft.io/collections/items/0x09421f533497331e1075fdca2a16e9ce3f52312b?sort=price_low_to_high"
              className={styles.button + " " + styles.buttonPrimary}
              style={{display: "inline-flex", alignItems: "center", justifyContent: "center"}}
            >
              Buy Hellcats
            </a>
          </div>
        </div>
      )}
    </>
  );
}
export function CatsListLoop(props) {
  let { catsArray, setCatsArray } = props;

  function ItemClicked(index) {
    const tempArray = [...catsArray];
    tempArray[index].selected = !tempArray[index].selected;
    setCatsArray(tempArray);
  }
  /*eslint-disable @next/next/no-img-element */

  return (
    <ul className={styles.catsList}>
      {catsArray.map((element, index) => {
        let selected = element.selected ? styles.selected : "";
        console.log(element.image)
        return (
          <li key={index} className={selected}>
            <div className={styles.catCard} onClick={() => ItemClicked(index)}>
              <div className={styles.cardHeader}>
                <span className={styles.cardTitle}>HellCat #{element.token_id}</span>
                <span className={styles.selectedIcon}></span>
              </div>
              {/* /.cardTitle */}
              <div className={styles.cardBody}>
                <img src={element.image} alt="NFT" style={{maxWidth: "100%"}}/>
              </div>
              {/* /.cardBody */}
            </div>
            {/* /.catCard */}
          </li>
        );
      })}
    </ul>
  );
}
