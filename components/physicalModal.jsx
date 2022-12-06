import Image from "next/image";

/* eslint-disable */


export default function BuyNowModal(props) {
    //physical item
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
            <h4>adresa plm:</h4>
            <h4>{userTotalTMT} $TMTTMT</h4>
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
              handleRaffleBuy(props);
            }}
          >
            PAY WITH $TMT
          </button>
        </div>
      </div>
    );
  }