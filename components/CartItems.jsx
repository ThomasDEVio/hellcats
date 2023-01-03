import Image from "next/image";
import delete_cart from "../public/images/delete_cart.png";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../redux/slices/cartSlice";
import MerchModal from "./merchModal";
import { useState, useEffect, useContext } from "react";
import stylesModal from "../styles/items.module.css";
import lock from "../public/images/lock.png";
import { WalletContext } from "./walletContext";

export default function CartItems(props) {
  const cart = useSelector((state) => state.cart);

  let itemTypeToReturn = props.itemTypeToReturn;
  //return multiple items here
  return (
    <>
      {Object.keys(cart).map((key) => {
        return <CartItem key={key} itemTypeToReturn={itemTypeToReturn} cartItemObject={cart[key]} />;
      })}
    </>
  );
}

function CartItem(props) {
  const { itemTypeToReturn, cartItemObject } = props;

  if (itemTypeToReturn === "cartItemOverlay") {
    return <CartItemForOverlay cartItemObject={cartItemObject} />;
  }
  if (itemTypeToReturn === "cartItemDesktop") {
    return <CartItemForCartPageDesktop cartItemObject={cartItemObject} />;
  }
  if (itemTypeToReturn === "cartItemMobile") {
    return <CartItemForCartPageMobile cartItemObject={cartItemObject} />;
  }
}

function CartItemForCartPageDesktop(props) {
  const { cartItemObject } = props;
  let item = cartItemObject?.product?.item;
  let itemQuantity = cartItemObject?.product?.itemQuantity;
  let itemSize = cartItemObject?.options?.itemSize;
  let totalItemPrice = item?.price * itemQuantity;

  let images_array = item?.image.split(",");
  const dispatch = useDispatch();

  function deleteItem(e) {
    e.preventDefault();
    dispatch(removeFromCart({ product: { item: item, itemQuantity: itemQuantity }, options: { itemSize } }));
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
              <h4>{item?.title}</h4>
              <p>{item?.description}</p>
            </div>
          </div>
          <button onClick={deleteItem}>
            <Image src={delete_cart} width={23} height={23} alt="Delete item" />
          </button>
        </div>
      </td>
      <td>
        <h5>{item?.price + " " + item?.currency}</h5>
      </td>
      <td>
        {itemQuantity}
        {/* <select name="quantity" id="quantity">
          <option value="1">{itemQuantity}</option>
          <option value="2">2</option>
        </select> */}
      </td>
      <td>
        {/*" if it doesnt have size, dont show this column"*/}
        {/* <select name="size" id="size">
          <option value="1">{itemSize}</option>
          <option value="2">2</option>
        </select> */}
        {itemSize}
      </td>
      <td>
        <h5>{totalItemPrice} TMT</h5>
      </td>
    </tr>
  );
}

function CartItemForCartPageMobile(props) {
  const dispatch = useDispatch();
  const { cartItemObject } = props;
  let item = cartItemObject?.product?.item;
  let itemQuantity = cartItemObject?.product?.itemQuantity;
  let itemPrice = item?.price;
  let itemSize = cartItemObject?.options?.itemSize;

  let images_array = item?.image.split(",");

  function deleteItem(e) {
    e.preventDefault();
    dispatch(removeFromCart({ product: { item: item, itemQuantity: itemQuantity }, options: { itemSize } }));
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
          <h4>{item?.title}</h4>
          <div className="selectsOuterContainer">
            <div className="selectsContainer">
              <h5>Quantity</h5>
              {/* <select name="quantity" id="quantity">
                <option value="1">1</option>
                <option value="2">2</option>
              </select> */}
              {itemQuantity}
            </div>
            <div className="selectsContainer">
              <h5>Size</h5>
              {itemSize}
              {/* <select name="size" id="size">
                <option value="1">M</option>
                <option value="2">2</option>
              </select> */}
            </div>
            <h5>{itemPrice} TMT</h5>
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
  const { cartItemObject } = props;
  let item = cartItemObject?.product?.item;
  let itemQuantity = cartItemObject?.product?.itemQuantity;
  let itemSize = cartItemObject?.options?.itemSize;
  let images_array = item?.image.split(",");
  const dispatch = useDispatch();

  function deleteItem(e) {
    e.preventDefault();
    dispatch(removeFromCart({ product: { item: item, itemQuantity: itemQuantity }, options: { itemSize } }));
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
          <h4>{item?.title}</h4>
          <h5>
            {cartItemObject.product.itemQuantity} X {item?.price}
          </h5>
        </div>
      </div>
      <button onClick={deleteItem}>
        <Image src={delete_cart} width={23} height={23} alt="Delete item" />
      </button>
    </div>
  );
}

export function CheckoutCartButton() {
  const [ShowCheckoutModal, setShowCheckoutModal] = useState(false);
  const [userTotalTMT, setUserTotalTMT] = useState(false);
  const [wallet, setWallet] = useState();
  const walletTemp = useContext(WalletContext).account;
  const cart = useSelector((state) => state.cart);
  let howManyItemsCanUserBuy = process.env.NEXT_PUBLIC_HOW_MANY_ITEMS_USER_CAN_BUY;
  const merchItemQuantity = cart.reduce((accumulator, item) => accumulator + item.product.itemQuantity, 0);

  useEffect(() => {
    if (walletTemp) {
      setWallet(walletTemp);
    }
  }, [walletTemp]);
  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    try {
      const getPersonalStats = async () => {
        const response = await fetch(`${process.env.NEXT_PUBLIC_PREFIX}/api/getPersonalStats?wallet=${wallet}&onlyBalance=true`, { signal });
        const data = await response.json();
        if (data >= 0) {
          setUserTotalTMT(data);
        }
      };
      getPersonalStats();
    } catch (error) {
      console.log(error);
    }
    return () => {
      controller.abort();
    };
  }, [wallet]);
  async function checkoutCart(e) {
    e.preventDefault();
    await fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/getUsersMerchPurchasesAmount", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        wallet,
      }),
    })
      .then((response) => response.json())
      .then((response) => {
        let merchQuantity = parseInt(merchItemQuantity);
        if (response.response >= howManyItemsCanUserBuy || response.response + merchQuantity > howManyItemsCanUserBuy) {
          if (response.response == howManyItemsCanUserBuy) {
            alert(`You have already bought ${response.response} items, you can't buy anymore!`);
          } else if (response.response + merchQuantity > howManyItemsCanUserBuy) {
            if (response.response == 0) {
              alert(`Too many items in cart, you can only buy ${howManyItemsCanUserBuy} , please modify amount!`);
            } else {
              alert(
                `You have already bought ${response.response} items, you can only buy ${
                  howManyItemsCanUserBuy - response.response
                } more, please modify amount!`
              );
            }
          }
        } else {
          setShowCheckoutModal(true);
        }
      });
  }
  return (
    <>
      {ShowCheckoutModal && (
        <div className={stylesModal.stakeModal + " " + stylesModal.marketplaceModal}>
          <MerchModal wallet={wallet} cart={cart} userTotalTMT={userTotalTMT} setShowCheckoutModal={setShowCheckoutModal} />
        </div>
      )}
      <button onClick={checkoutCart} className="red_button whiteImageToRedHover">
        <span>
          <Image width={18} height={20} alt="Checkout" src={lock} />
        </span>
        <span>CHECKOUT</span>
      </button>
    </>
  );
}
