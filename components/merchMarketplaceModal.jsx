import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "../styles/items.module.css";
import closeImg from "../public/images/close.svg";
import { ProductSlider } from "./productSlider";
import FullWidthNumberForm from "./fullWidthNumberForm.jsx";
import { useMediaQuery } from "react-responsive";
import closeLeft_arrow from "../public/images/staking/closeLeft_arrow.png";

export default function MerchMarketplaceModal(props) {
  const [totalSupplyPhysicalItem,settotalSupplyPhysicalItem] = useState(0);
  const { setShowMarketplaceModal, merchItemSize, setPhysicalItemSize, images_array,setPhysicalItemQuantity } = props;
  const { item } = props.props;
  const Desktop = useMediaQuery({ query: "(min-width: 769px)" });
  const Mobile = useMediaQuery({ query: "(max-width: 768.9px)" });

  function handlePhysicalItemBuy(event) {
    event.preventDefault();
    let count = event.target.ticket_amount.value;

    // setPhysicalItemQuantity(event.target.ticket_amount.value);

    alert(`buy merch item ${item.title} size ${merchItemSize} quantity ${count} wallet: ${props.wallet}`);
  }

  useEffect(() => {
    let parsed_Details = JSON.parse(item.extra_details);
    let count = 0;    
    Object.keys(parsed_Details).forEach((key) => {
      count += parsed_Details[key]?.amount
    });
    settotalSupplyPhysicalItem(count);
  }, [item]);

  return (
    <div className={styles.MarketplaceModal + " " + styles.MarketplaceFiftyFifty}>
      {Mobile && (
        <>
          <div className={styles.MarketplaceModalMobileTopSection}>
            <button
              className={styles.stakeCloseBtn}
              onClick={() => {
                setShowMarketplaceModal(false);
              }}
            >
              <Image src={closeLeft_arrow} width="11px" height="17px" alt="Close" />
            </button>
            <h3>{item.title}</h3>
          </div>
          <div className={styles.MarketplaceModalMobileInfoSection}>
            <div>
              <div>
                <h4>Price</h4>
                <b>{item.price}&nbsp;$TMT</b>
              </div>
            </div>

            <div>
              <div>
                <h4>Items Left:</h4>
                <b>{totalSupplyPhysicalItem}&nbsp;items</b>
              </div>
            </div>
          </div>
        </>
      )}
      <div className={styles.MarketplaceModalLeft}>
        <ProductSlider images_array={images_array} />
      </div>
      <div className={styles.MarketplaceModalRight}>
        {Desktop && (
          <>
            <button
              className={styles.stakeCloseBtn}
              onClick={() => {
                setShowMarketplaceModal(false);
              }}
            >
              <Image src={closeImg} width="24px" height="24px" alt="Close" />
            </button>
            <div>
              <h3>{item.title}</h3>
            </div>
            <div className={styles.MarketplaceModalRightSectionContainer}>
              <div className={styles.MarketplaceModalRightSectionLeft}>
                <form className={styles.MarketplacePriceBid} onSubmit={handlePhysicalItemBuy}>
                  <div>
                    <h4>
                      Price: <b>{item.price}&nbsp;$TMT</b>
                    </h4>
                  </div>
                  <div>
                    <h4>
                      Items Left: <b>{totalSupplyPhysicalItem}&nbsp;items</b>
                    </h4>
                  </div>
                  <div className={styles.sizeAndQuantity}>
                    <select
                      required
                      name="item_size"
                      value={merchItemSize}
                      onChange={(e) => {
                        setPhysicalItemSize(e.target.value);
                      }}
                    >
                      <option value="" selected disabled hidden>
                        size
                      </option>
                      <option value="XS">XS</option>
                      <option value="S">S</option>
                      <option value="M">M</option>
                      <option value="L">L</option>
                      <option value="XL">XL</option>
                    </select>
                    <FullWidthNumberForm ticket_cap={item.ticket_cap} />
                  </div>

                  <button className="red_button">BUY NOW</button>
                </form>
                <div className={styles.stakingModalDescription}>
                  <h5>Description</h5>
                  <p>{item.description}</p>
                </div>
              </div>
            </div>
          </>
        )}

        {Mobile && (
          <>
            <div className={styles.stakingModalDescription}>
              <h5>Description</h5>
              <p>{item.description}</p>
            </div>

            <form className={styles.MarketplacePriceBid} onSubmit={handlePhysicalItemBuy}>
              <div className={styles.sizeAndQuantity}>
                <select
                  required
                  name="item_size"
                  value={merchItemSize}
                  onChange={(e) => {
                    setPhysicalItemSize(e.target.value);
                  }}
                >
                  <option value="" selected disabled hidden>
                    size
                  </option>
                  <option value="XS">XS</option>
                  <option value="S">S</option>
                  <option value="M">M</option>
                  <option value="L">L</option>
                  <option value="XL">XL</option>
                </select>
                <FullWidthNumberForm />
              </div>
                <button className="red_button">BUY NOW</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
