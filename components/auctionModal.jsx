import Image from "next/image";
import closeImg from "../public/images/close.svg";

/* eslint-disable  */

export default function AuctionModal(props) {
    const setShowCheckoutModal = props.setShowCheckoutModal;
    return (
      <div className={styles.checkoutModal}>
        <h2>Checkout</h2>
        <button
          className={styles.stakeCloseBtn}
          onClick={() => {
            setShowCheckoutModal(false);
          }}
        >
          <Image src={closeImg} width="24px" height="24px" alt="Close" />
        </button>
        <div>
          <span>
            <h4>MY $TMT available for purchase:</h4>
            <h4>{userTotalTMT} $TMT</h4>
          </span>
          <span>
            <h4>My bid:</h4>
            <h4>{UserInputBidAmount} $TMT</h4>
          </span>
          <hr />
          <span>
            <h4>Amount of $TMT you will have left after the bidding:</h4>
            <h4>400 $TMT</h4>
          </span>

          <button
            className={styles.stakeButtons + " red_button"}
            onClick={() => {
              handleUserBid(item, "raffle");
            }}
          >
            PLACE MY BID
          </button>
        </div>
      </div>
    );
  }