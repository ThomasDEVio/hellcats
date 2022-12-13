import Image from "next/image";
// import { useContext } from "react";
import styles from "../styles/items.module.css";
import closeImg from "../public/images/close.svg";
// import { WalletContext } from "./walletContext";
import handleRaffleBuy from "../lib/handleRaffleBuy";


export default function MerchModal(props) {
  // const wallet = useContext(WalletContext).account
  const {
    setShowCheckoutModal,
    userTotalTMT,
    UserInputBidAmount
  } = props;
    //merch item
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