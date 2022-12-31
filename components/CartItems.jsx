import Image from "next/image";
import delete_cart from "../public/images/delete_cart.png";

export default function CartItems(props) {
  //get type of item to return, overlayCartItem, cartItemDesktop cartItemMobile
  //get users cart items
  //foreach item in cart, render a cart item
  let name = "AUCTION-HELLCAT #2435";
  let price = "50 TMT";
  let quantity = "1";
  let image = "/hellcat_170/1.webp";
  let item = {
    name: name,
    price: price,
    quantity: quantity,
    image: image,
  };
  let itemTypeToReturn = props.itemTypeToReturn;
  console.log(itemTypeToReturn);
  //return multiple items here
  return (
    <>
      <CartItem itemTypeToReturn={itemTypeToReturn} item={item} />
      <CartItem itemTypeToReturn={itemTypeToReturn} item={item} />
      <CartItem itemTypeToReturn={itemTypeToReturn} item={item} />
    </>
  );
}

function CartItem(props) {
  const { itemTypeToReturn, item } = props;

  if (itemTypeToReturn === "cartItemOverlay") {
    return <CartItemForOverlay item={item} />;
  }
  if (itemTypeToReturn === "cartItemDesktop") {
    let description ="Lorem Ipsum Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...";
    return <CartItemForCartPageDesktop item={{...item, description}}  />;
  }
  if (itemTypeToReturn === "cartItemMobile") {
    return <CartItemForCartPageMobile item={item} />;
  }
}

function CartItemForCartPageDesktop(props) {
  let images_array = props?.item?.image.split(",");
  let itemPrice = "500 TMT";
  let itemQuantity = "1";
  let itemSize = "M";
  let TotalitemPrice = "500 TMT";

  function deleteItem(e) {
    e.preventDefault();
    //delete item from cart
    alert("delete item");
  }
  /*eslint-disable @next/next/no-img-element */
  return (
    <tr>
      <td>
        <div className="cartItemContainer cartItemContainerForCartpageDesktop">
          <div className="cartItem">
            <div className="cartItemLeft">
              <picture>
                <img alt="" src={`${process.env.NEXT_PUBLIC_PREFIX}/images/marketplace${images_array[0]}`} width={135} height={135} />
              </picture>
            </div>
            <div className="cartItemRight">
              <h4>{props?.item?.name}</h4>
              <p>{props?.item?.description}</p>
            </div>
          </div>
          <button onClick={deleteItem}>
            <Image src={delete_cart} width={23} height={23} alt="Delete item" />
          </button>
        </div>
      </td>
      <td>
        <h5>{itemPrice}</h5>
      </td>
      <td>
        <select name="quantity" id="quantity">
          <option value="1">1</option>
          <option value="2">2</option>
        </select>
      </td>
      <td>{/*" if it doesnt have size, dont show this column"*/}
        <select name="size" id="size">
          <option value="1">M</option>
          <option value="2">2</option>
        </select>
      </td>
      <td>
        <h5>{TotalitemPrice}</h5>
      </td>
    </tr>
  );
}

function CartItemForCartPageMobile(props) {
  let images_array = props?.item?.image.split(",");

  function deleteItem(e) {
    e.preventDefault();
    //delete item from cart
    alert("delete item");
  }
  /*eslint-disable @next/next/no-img-element */

  return (
    <div className="cartItemContainer cartItemContainerForCartpageMobile">
      <div className="cartItem">
        <div className="cartItemLeft">
          <picture>
            <img alt="" src={`${process.env.NEXT_PUBLIC_PREFIX}/images/marketplace${images_array[0]}`} width={70} height={70} />
          </picture>
        </div>
        <div className="cartItemRight">
          <h4>{props?.item?.name}</h4>
          <div className="selectsOuterContainer">
            <div className="selectsContainer">
              <h5>Quantity</h5>
              <select name="quantity" id="quantity">
                <option value="1">1</option>
                <option value="2">2</option>
              </select>
            </div>
            <div className="selectsContainer">
              <h5>Size</h5>
              <select name="size" id="size">
                {/*get sizes for each product :((( **/}
                <option value="1">M</option>
                <option value="2">2</option>
              </select>
            </div>
            <h5>500 TMT</h5>
          </div>
        </div>
      </div>
      <button onClick={deleteItem}>
        <Image src={delete_cart} width={23} height={23} alt="Delete item" />
      </button>
    </div>
  );
}
function CartItemForOverlay(props) {
  let images_array = props?.item?.image.split(",");

  function deleteItem(e) {
    e.preventDefault();
    //delete item from cart
    alert("delete item");
  }
  /*eslint-disable @next/next/no-img-element */

  return (
    <div className="cartItemContainer">
      <div className="cartItem">
        <div className="cartItemLeft">
          <picture>
            <img alt="" src={`${process.env.NEXT_PUBLIC_PREFIX}/images/marketplace${images_array[0]}`} width={70} height={70} />
          </picture>
        </div>
        <div className="cartItemRight">
          <h4>{props?.item?.name}</h4>
          <h5>
            {props?.item?.quantity} X {props?.item?.price}
          </h5>
        </div>
      </div>
      <button onClick={deleteItem}>
        <Image src={delete_cart} width={23} height={23} alt="Delete item" />
      </button>
    </div>
  );
}

import lock from "../public/images/lock.png";
export function CheckoutCartButton(props) {
  function checkoutCart(e) {
    e.preventDefault();
    console.log("checkout cart");
  }
  return (
    <button onClick={checkoutCart} className="red_button whiteImageToRedHover">
      <Image width={18} height={20} alt="Checkout" src={lock} /> CHECKOUT
    </button>
  );
}
