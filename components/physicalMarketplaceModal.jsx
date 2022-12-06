import Image from "next/image";
import { useState } from "react";
import styles from "../styles/items.module.css";
/* eslint-disable */
export default function PhysicalMarketplaceModal(props) {
    const [count, setCount] = useState(1);

    function handlePhysicalItemBuy(event) {
      event.preventDefault();
      alert("buy physical item");
    }

    function decrement(e) {
      e.preventDefault();
      if (count > 1) {
        setCount(count - 1);
      }
    }
    function increment(e) {
      e.preventDefault();
      setCount(count + 1);
    }

    return (
      <div className={styles.MarketplaceModal + " " + styles.MarketplaceFiftyFifty}>
        <div className={styles.MarketplaceModalLeft}>
          <Image layout="fill" alt="" src={`${process.env.NEXT_PUBLIC_PREFIX}/images/${props.props.img}`} />
        </div>
        <div className={styles.MarketplaceModalRight}>
          <button
            className={styles.stakeCloseBtn}
            onClick={() => {
              setShowMarketplaceModal(false);
            }}
          >
            <Image src={closeImg} width="24px" height="24px" alt="Close" />
          </button>

          <div>
            <h3>
              {typeFrontFriendly} - {props.props.title}
            </h3>
          </div>

          <div className={styles.MarketplaceModalRightSectionContainer}>
            <div className={styles.MarketplaceModalRightSectionLeft}>
              <form className={styles.MarketplacePriceBid} onSubmit={handlePhysicalItemBuy}>
                <div>
                  <h4>
                    Price: <b>{itemPrice}&nbsp;$TMT</b>
                  </h4>
                </div>
                <div>
                  <h4>
                    Total supply: <b>{totalSupplyPhysicalItem}&nbsp;items</b>
                  </h4>
                </div>
                <div>
                  <h4>
                    time left: <b>{human_readable_time_left}</b>
                  </h4>
                </div>
                <div className={styles.sizeAndQuantity}>
                  <select
                    required
                    name="item_size"
                    value={physicalItemSize}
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
                  <div className={styles.fullWidthNumber + " " + styles.halfWidthNumber}>
                    <button onClick={(e) => decrement(e)}>-</button>
                    <input
                      type="number"
                      name="ticket_amount"
                      placeholder="1"
                      min="1"
                      value={count}
                      onChange={(e) => setCount(e.target.value)}
                      required
                    />
                    <button onClick={(e) => increment(e)}>+</button>
                  </div>
                </div>

                <button className="red_button">BUY NOW</button>
              </form>
              <div className={styles.stakingModalDescription}>
                <h5>Description</h5>
                <p>
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text
                  ever since the 1500s.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }