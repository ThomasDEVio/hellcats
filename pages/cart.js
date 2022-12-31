import styles from "../styles/Cart.module.css";
import { useMediaQuery } from "react-responsive";
import CartItems, { CheckoutCartButton } from "../components/CartItems";
import cartIcon from "../public/images/cart.svg";
import Image from "next/image";
import { useSelector, useDispatch } from "react-redux";
import { incrementQuantity, decrementQuantity, removeFromCart, deleteCart } from "../redux/slices/cartSlice";

export default function CartPage() {
  const Mobile = useMediaQuery({ query: "(max-width: 768.9px)" });
  const Desktop = useMediaQuery({ query: "(min-width: 769.9px)" });

  return (
    <div className={styles.Cart_container}>
      {Desktop && <CartDesktop />}
      {Mobile && <CartMobile />}
    </div>
  );
}

function CartDesktop() {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const getTotalPrice = () => {
    return cart.reduce((accumulator, item) => accumulator + item.quantity * item.product.price, 0);
  };
  console.log(cart);

  return (
    <div className={styles.CartDesktopContainer}>
      <h1>CART</h1>
      <h3>
        <Image alt="Cart icon" src={cartIcon} /> MY CART
      </h3>
      <div className={styles.CartDesktopInnerContainer}>
        <div>
          <div className={styles.CartDesktopTableContainer}>
            <table cellPadding={0} cellSpacing={0}>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Size</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                <CartItems itemTypeToReturn="cartItemDesktop" />
              </tbody>
            </table>
          </div>
        </div>
        <div>
          <div>
            <h2>CART TOTAL</h2>
            <CartFooter />
          </div>
        </div>
      </div>
    </div>
  );
}

function CartMobile() {
  return (
    <div className={styles.CartMobileContainer}>
      <h1>CART</h1>
      <div className={styles.CartMobileMiddleContainer}>
        <h3>
          <Image alt="Cart icon" src={cartIcon} /> MY CART
        </h3>
        <div className={styles.CartMobileInnerContainer}>
          <CartItems itemTypeToReturn="cartItemMobile" />
        </div>
        <CartFooter />
      </div>
    </div>
  );
}

function CartFooter(props) {
  let itemsCount = 0;
  let totalCost = "550 TMT";
  return (
    <div className={styles.CartFooter}>
      <div className={styles.CartFooterRow}>
        <div>
          <h5>
            Taxes & Shipping <span>(USDC)</span>
          </h5>
        </div>
        <div>
          <h5>TBD </h5>
        </div>
      </div>

      <div className={styles.CartFooterRow + " " + styles.redRow}>
        <div>
          <h5>2 Items</h5>
        </div>
        <div>
          <h5>550 TMT</h5>
        </div>
      </div>

      <CheckoutCartButton />
    </div>
  );
}
