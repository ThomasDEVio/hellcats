/* eslint-disable @next/next/no-img-element */
import { useEffect, useState, useContext, useRef, useLayoutEffect } from "react";
import { CSSTransitionGroup } from "react-transition-group"; // ES6
import CountdownTo from "../components/countdown.jsx";
import styles from "../styles/items.module.css";
import { WalletContext } from "./walletContext";
import useDimensions from "react-cool-dimensions";
import MarketplaceModals from "./marketplaceModals.jsx";

// MOVE FROM VARIABLES, STATE DECLARATIONS CLOSER TO COMPONENTS
export function MarketplaceItem(props) {
  const [ShowMarketplaceModal, setShowMarketplaceModal] = useState(false);
  const [ShowCheckoutModal, setShowCheckoutModal] = useState(false);
  const [ErrorModal, setShowErrorModal] = useState();
  const [UserInputBidAmount, setUserInputBidAmount] = useState(undefined);
  const [ticketAmount, setTicketAmount] = useState();
  const [physicalItemSize, setPhysicalItemSize] = useState(undefined);
  const [physicalItemQuantity, setPhysicalItemQuantity] = useState(1);
  const [userTotalTMT, setUserTotalTMT] = useState(0);

  let WalletFromContext = useContext(WalletContext);
  let wallet = WalletFromContext.account;

  let item = props.item;

  let totalPlayers,
    totalPlayersCount,
    totalTicketsPurchased = 0;

  let pricePerTicket = item.price;
  let cartTotalPrice = ticketAmount * pricePerTicket;
  let userTotalTMTAfterPurchase = userTotalTMT - cartTotalPrice;
  let images_array = item.image.split(",");

  try {
    totalPlayers = JSON.parse(item?.extra_details);
    totalTicketsPurchased = 0; //add amount of tickets purchased for each player inside totalplayers
    Object.keys(totalPlayers).forEach(function (key) {
      totalTicketsPurchased += totalPlayers[key].amount;
    });
  } catch (error) {
    totalPlayers = {};
  }
  totalPlayersCount = Object.keys(totalPlayers).length;

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    try {
      const getPersonalStats = async () => {
        const response = await fetch(`${process.env.NEXT_PUBLIC_PREFIX}/api/getPersonalStats?wallet=${wallet}&onlyBalance=true`, { signal });
        const data = await response.json();
        if (data > 0) {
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

  useEffect(() => {
    if (UserInputBidAmount > 0) {
      setShowCheckoutModal(true);
    }
  }, [UserInputBidAmount]);

  useEffect(() => {
    if (ticketAmount >= 1) {
      setShowCheckoutModal(true);
    }
  }, [ticketAmount]);

  useEffect(() => {
    if (physicalItemQuantity >= 1) {
      setShowCheckoutModal(true);
    }
  }, [physicalItemQuantity]);

  let typeFrontFriendly;
  if (item.type === "auction") {
    typeFrontFriendly = "Auction";
  }
  if (item.type === "buy_now") {
    typeFrontFriendly = "BUY NOW";
  }
  if (item.type === "raffle") {
    typeFrontFriendly = "RAFFLE";
  }

  function marketplaceItemCTA() {
    if (wallet?.length < 42 || !wallet) {
      setShowMarketplaceModal(false);
      setShowCheckoutModal(false);
      setTicketAmount();
      alert("Please connect your wallet first!");
      return;
    }

    setShowMarketplaceModal(true);
    setShowCheckoutModal(false);
  }


  // const [width, setWidth] = useState(0);

  // useLayoutEffect(() => {
  //   setWidth(ref.current.offsetWidth);
  // }, [width,setWidth]);

  const { observe, width } = useDimensions();


  return (
    /*eslint-disable @next/next/no-img-element */
    <>
      <div className={styles.latestItemContainer}>
        <div>
          <h4 className={styles.latestItemTitle}>
            {typeFrontFriendly} - {item.title}
          </h4>
          <span>
            <picture style={{ display: "flex", alignItems: "center", justifyContent: "center",maxHeight: width || "unset"}}>
              <img ref={observe} alt="" style={{maxHeight: width || "unset" }} src={`${process.env.NEXT_PUBLIC_PREFIX}/images/marketplace${images_array[0]}`} />
            </picture>
          </span>
          <h5>
            Ticket price: <b>{pricePerTicket}&nbsp;$TMT </b>
          </h5>
          <h5>
            Number of participants: <b>{totalPlayersCount}</b>
          </h5>
          <h5>
            Time left: <b>{item.winner ? "0" : <CountdownTo finish_time={item.finish_time} />}</b>
          </h5>
          {item.type === "auction" && <button onClick={() => marketplaceItemCTA(item.title)}>BID</button>}
          {item.type === "buy_now" && <button onClick={() => marketplaceItemCTA(item.title)}>BUY NOW</button>}
          {item.type === "raffle" && <button onClick={() => marketplaceItemCTA(item.title)}>{item.winner ? "VIEW" : "PURCHASE"}</button>}
        </div>
      </div>
      <CSSTransitionGroup transitionName="animation" transitionEnterTimeout={300} transitionLeaveTimeout={300}>
        {ShowMarketplaceModal && (
          <MarketplaceModals
            item={item}
            userTotalTMT={userTotalTMT}
            ticketAmount={ticketAmount}
            userTotalTMTAfterPurchase={userTotalTMTAfterPurchase}
            setShowMarketplaceModal={setShowMarketplaceModal}
            setShowCheckoutModal={setShowCheckoutModal}
            setTicketAmount={setTicketAmount}
            ShowCheckoutModal={ShowCheckoutModal}
            totalPlayers={totalPlayers}
            wallet={wallet}
            images_array={images_array}
            typeFrontFriendly={typeFrontFriendly}
            pricePerTicket={pricePerTicket}
            totalPlayersCount={totalPlayersCount}
            props={props}
          />
        )}
      </CSSTransitionGroup>
    </>
  );
}
