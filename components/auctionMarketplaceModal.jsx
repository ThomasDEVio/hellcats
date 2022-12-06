import { Statsbox, WhiteStatsbox } from "../components/statsbox.jsx";
import inputNrImage from "../public/images/input_number.png";
import Image from "next/image";
import styles from "../styles/items.module.css";
/* eslint-disable  */

export default function AuctionMarketplaceModal(props) {
  function BidHistory(props) {
    return (
      <div>
        <span>{props.address}</span>
        <span>{props.age}</span>
        <span>{props.amount}&nbsp;$TMT</span>
      </div>
    );
  }
  function handleMarketplaceBid(event) {
    event.preventDefault();
    let bid_amount = event.target.bid_amount.value;
    setUserInputBidAmount(bid_amount);
  }
  return (
    <div className={styles.MarketplaceModal}>
      <div className={styles.MarketplaceModalLeft}>
        <Image alt="" layout="fill" src={`${process.env.NEXT_PUBLIC_PREFIX}/images/staking/${props.props.img}`} />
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
            <form className={styles.MarketplacePriceBid} onSubmit={handleMarketplaceBid}>
              <div>
                <h4>
                  START PRICE: <b>{price}&nbsp;$TMT</b>
                </h4>
                <h4>
                  TIME LEFT: <b>{human_readable_time_left}</b>
                </h4>
              </div>
              <label>
                BID AMOUNT:
                <input type="number" name="bid_amount" placeholder={price} min={price} defaultValue={UserInputBidAmount} required />
                <Image src={inputNrImage} alt="" />
              </label>
              <button className="red_button">BID NOW</button>
            </form>
            <div className={styles.traitsContainer + " statsboxContainer"}>
              <Statsbox title="background" value="Green 13.95%" />
              <Statsbox title="fur" value="Luna 1.14%" />
              <Statsbox title="clothes" value="Orange Puffer 4.80%" />
              <Statsbox title="mouth" value="Handlebars 2.34%" />
              <Statsbox title="eyes" value="Luna Tattoo 1.83%" />
              <Statsbox title="hat" value="Hoops 4.29%" />
            </div>
            <div className={styles.stakingModalDescription}>
              <h5>Description</h5>
              <p>
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever
                since the 1500s.
              </p>
            </div>
            <div>
              <h5>How to cancel my bid?</h5>
              <p>
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever
                since the 1500s.
              </p>
            </div>
          </div>

          <div className={styles.MarketplaceModalRightSectionRight}>
            <div className="statsboxContainer">
              <WhiteStatsbox title="Project" value="hellcats" />
              <WhiteStatsbox title="Winners" value="1" />
              <WhiteStatsbox title="NFTs" value="1" />
              <WhiteStatsbox title="collection" value="2" />
            </div>
            <div className={styles.MarketplaceBidHistory}>
              <h5>Bid History</h5>
              <div>
                <BidHistory address="DQHU....2Q2a" age="2 months ago" amount="850" />
                <BidHistory address="DQHU....2Q2a" age="4 months ago" amount="550" />
                <BidHistory address="DQHU....2Q2a" age="5 months ago" amount="350" />
                <BidHistory address="DQHU....2Q2a" age="6 months ago" amount="450" />
                <BidHistory address="DQHU....2Q2a" age="7 months ago" amount="550" />
                <BidHistory address="DQHU....2Q2a" age="8 months ago" amount="650" />
                <BidHistory address="DQHU....2Q2a" age="9 months ago" amount="750" />
                <BidHistory address="DQHU....2Q2a" age="10 months ago" amount="850" />
                <BidHistory address="DQHU....2Q2a" age="11 months ago" amount="950" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
