import Image from "next/image";
import styles from "../styles/items.module.css";
import closeImg from "../public/images/close.svg";
import { useRef } from "react";
import handleMerchBuy from "../lib/handleMerchBuy";

export default function MerchModal(props) {
  // const wallet = useContext(WalletContext).account
  const { setShowCheckoutModal, userTotalTMT, cart, wallet } = props;
  const totalItemsPrice = cart.reduce((accumulator, item) => accumulator + item.product.itemQuantity * item.product.item.price, 0);

  const SubmitButton = useRef(null);

  function handleClick() {
    SubmitButton.current.click();
  }
  async function handleFormSubmit(e) {
    e.preventDefault();
    const form = e.target;

    const userFormData = {
      email: form.email.value,
      first_name: form.first_name.value,
      last_name: form.last_name.value,
      street_address: form.street_address.value,
      town_city: form.town_city.value,
      zip_code: form.zip_code.value,
      country: form.country.value,
      state_county: form.state_county.value,
      region: form.region.value,
    };
    if (userFormData.region === "default") {
      alert("Please select a region");
      return;
    }
    const handleMerchBuyResponse = await handleMerchBuy(userFormData, cart, wallet);
    if (handleMerchBuyResponse) {
      alert('Your order has been placed! Thank you for your support!')
      alert(handleMerchBuyResponse)
    }else{
      alert('altceva')
      alert(handleMerchBuyResponse)
    }
  }
  //merch item
  return (
    <div className={styles.shippingModal}>
      <h2>Checkout</h2>
      <button
        className={styles.stakeCloseBtn}
        onClick={() => {
          setShowCheckoutModal(false);
        }}
      >
        <Image src={closeImg} width="24px" height="24px" alt="Close" />
      </button>
      <div className={styles.shippingModalOuterContainer}>
        <div className={styles.shippingContainer}>
          <h3>SHIPPING INFORMATION</h3>
          <form action="?" onSubmit={handleFormSubmit}>
            <button ref={SubmitButton} style={{ display: "none" }}></button>
            <div className={styles.oneInputContainer}>
              <div>
                <div className={styles.inputContainer}>
                  <label htmlFor="email">Email</label>
                  <input autoFocus type="email" required id="email" name="email" placeholder="hellcats@gmail.com" />
                </div>
              </div>
            </div>
            <div className={styles.dualInputContainer}>
              <div>
                <div className={styles.inputContainer}>
                  <label htmlFor="first_name">First name *</label>
                  <input type="text" required id="first_name" name="first_name" placeholder="Billing First name" />
                </div>
              </div>
              <div>
                <div className={styles.inputContainer}>
                  <label htmlFor="last_name">Last name *</label>
                  <input type="text" required id="last_name" name="last_name" placeholder="Billing Last name" />
                </div>
              </div>
            </div>
            <div className={styles.dualInputContainer}>
              <div>
                <div className={styles.inputContainer}>
                  <label htmlFor="street_address">Street address *</label>
                  <input type="text" required id="street_address" name="street_address" placeholder="Shipping address" />
                </div>
              </div>
              <div>
                <div className={styles.inputContainer}>
                  <label htmlFor="town_city">Town / City *</label>
                  <input type="text" required id="town_city" name="town_city" placeholder="Shipping City" />
                </div>
              </div>
            </div>
            <div className={styles.trioInputContainer}>
              <div>
                <div className={styles.inputContainer}>
                  <label htmlFor="zip_code">Zip Code *</label>
                  <input type="text" required id="zip_code" name="zip_code" placeholder="10001" />
                </div>
              </div>
              <div>
                <div className={styles.inputContainer}>
                  <label htmlFor="country">Country *</label>
                  <input type="text" required id="country" name="country" placeholder="United States (US)" />
                </div>
              </div>
              <div>
                <div className={styles.inputContainer}>
                  <label htmlFor="state_country">State / County *</label>
                  <input type="text" required id="state_county" name="state_county" placeholder="New York (NY)" />
                </div>
              </div>
            </div>

            <div className={styles.oneInputContainer}>
              <div>
                <div className={styles.inputContainer}>
                  <label>Region</label>
                  <div>
                    <select name="region" id="region" required>
                      <option hidden value="default">
                        Select region for shipping & taxes
                      </option>
                      <option value="asia">Asia</option>
                      <option value="america">America</option>
                      <option value="europe">Europe</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            <h5>Note: All shipping details are confidential and are not shared.</h5>
          </form>
        </div>
        <div className={styles.checkoutModal}>
          <div>
            <span>
              <h4>Your total $TMT</h4>
              <h4>{userTotalTMT} $TMT</h4>
            </span>
            <span>
              <h4>Cart price:</h4>
              <h4>{totalItemsPrice} $TMT</h4>
            </span>
            <hr />
            {userTotalTMT >= totalItemsPrice ? (
              <>
                <span>
                  <h4>$TMT left after purchase:</h4>
                  <h4>{userTotalTMT - totalItemsPrice} $TMT</h4>
                </span>

                <button
                  className={styles.stakeButtons + " red_button"}
                  onClick={() => {
                    handleClick();
                  }}
                >
                  PAY WITH $TMT + SHIPPING IN USDC
                </button>
              </>
            ) : (
              <>
                <span>
                  <h4>Not enough $TMT!</h4>
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
