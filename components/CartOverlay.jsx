import Image from "next/future/image";
import left_arrow from "../public/images/v2/products_slider_arrow.png";
import cartIcon from "../public/images/cart.svg";
import CartItems from "./CartItems";
import { CheckoutCartButton } from "./CartItems";
import Link from "next/link";

function viewCart(e) {
  e.preventDefault();
  console.log("view cart page");
}

export default function Cart(props) {
  let totalCartPrice = "550 TMT";
  return (
    <div className="cartContainer">
      <div className="cartInnerContainer">
        <div className="cartHeader">
          <button onClick={() => props?.setCartVisible((prevState) => !prevState)}>
            <Image alt="Back icon" src={left_arrow} />
          </button>
          <Image alt="Cart icon" src={cartIcon} />
          <h2>Cart total</h2>
        </div>
        <div className="cartItems">
          <CartItems itemTypeToReturn="cartItemOverlay" />
        </div>
      </div>
      <div className="cartFooter">
        <div>
          <h5>Subtotal</h5>
          <h5>{totalCartPrice}</h5>
        </div>
        <Link href="/cart">
          <button className="white_button redImageToWhiteHover" onClick={() => props?.setCartVisible((prevState) => !prevState)}>
            <Image width={18} height={13} alt="Checkout" src={cartIcon} /> View CART
          </button>
        </Link>
        <CheckoutCartButton />
      </div>
    </div>
  );
}
