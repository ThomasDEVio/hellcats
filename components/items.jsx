/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import { Component, useEffect, useCallback, useState, useContext } from "react";
import { CSSTransitionGroup } from "react-transition-group"; // ES6
import closeImg from "../public/images/close.svg";
import closeLeft_arrow from "../public/images/staking/closeLeft_arrow.png";
import { Statsbox, WhiteStatsbox } from "../components/statsbox.jsx";
import inputNrImage from "../public/images/input_number.png";
import CountdownTo from "../components/countdown.jsx";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styles from "../styles/items.module.css";
import { useMediaQuery } from "react-responsive";
import { WalletContext } from "./walletContext";
import router from "next/router";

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
  let price = 500; //get this dynamically from the database based on the title or w/e else from tabs.jsx
  let cartTotalPrice = ticketAmount * pricePerTicket;
  let userTotalTMTAfterPurchase = userTotalTMT - cartTotalPrice;
  let itemPrice = 50;
  let totalSupplyPhysicalItem = 120;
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

  function handleUserBid(item, type) {
    if (!wallet) {
      alert("Please connect your wallet first!");
      return;
    }

    if (type === "raffle") {
      let options = {
        wallet,
        amount: ticketAmount,
        title: item.title,
      };
      fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/buyTicketRaffle", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ options: options }),
      })
        .then((response) => response.json())
        .then((data) => {
          if (data.response == "modified") {
            router.reload(window.location.pathname);
          } else {
            alert(data.response);
          }
        });
    } else {
      alert("Bid amount: " + UserInputBidAmount + " for " + item.title);
    }
  }
  function handleMarketplaceBid(event) {
    event.preventDefault();
    let bid_amount = event.target.bid_amount.value;
    setUserInputBidAmount(bid_amount);
  }
  function handleBuyTickets(event) {
    event.preventDefault();
    setTicketAmount(event.target.ticket_amount.value);
  }

  function marketplaceItemCTA() {
    if (wallet?.length < 42 || !wallet) {
      setShowMarketplaceModal(false);
      setShowCheckoutModal(false);
      setTicketAmount();
      alert("Please connect your wallet first!");
      return;
    }

    setShowMarketplaceModal(true); //after logic is implemented, hide item from wallet
    setShowCheckoutModal(false);
  }
  function MarketplaceModal(props) {
    function CheckoutModal(props) {
      if (props.props.item.type == "auction") {
        return <AuctionModal props={props.props} />;
      }
      if (props.props.item.type == "buy_now") {
        return <BuyNowModal props={props.props} />;
      }
      if (props.props.item.type == "raffle") {
        return <RaffleModal props={props.props} />;
      }

      function AuctionModal(props) {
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
      function BuyNowModal(props) {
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

      function RaffleModal(props) {
        useEffect(() => {
          if (wallet?.length < 42 || !wallet) {
            setShowMarketplaceModal(false);
            setShowCheckoutModal(false);
            setTicketAmount();
            alert("Please connect your wallet first!");
            return;
          }
          if (userTotalTMTAfterPurchase < 0) {
            setTicketAmount();
            setShowCheckoutModal(false);
            alert("You don't have enough $TMT for this purchase!");
            return;
          }
        }, []);
        return (
          <div className={styles.checkoutModal}>
            <h2>Checkout</h2>
            <button
              className={styles.stakeCloseBtn}
              onClick={() => {
                setTicketAmount();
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
                <h4>Price per ticket:</h4>
                <h4>{pricePerTicket} $TMT</h4>
              </span>
              <span>
                <h4>Total tickets x $TMT amount:</h4>
                <h4>
                  {ticketAmount}&nbsp; x {pricePerTicket}&nbsp;$TMT
                </h4>
              </span>
              <hr />
              <span>
                <h4>Amount of $TMT you will have left after purchase:</h4>
                <h4>{userTotalTMTAfterPurchase} $TMT</h4>
              </span>

              <button
                className={styles.stakeButtons + " red_button"}
                onClick={() => {
                  handleUserBid(item, "raffle");
                }}
              >
                PAY WITH $TMT
              </button>
            </div>
          </div>
        );
      }
    }
    function MarketplaceItemOnClick(props) {
      if (props.props.item.type == "auction") {
        return <AuctionMarketplaceModal props={props.props} />;
      }
      if (props.props.item.type == "buy_now") {
        //PHYSICAL ITEM
        return <PhysicalMarketplaceModal props={props.props} />;
      }
      if (props.props.item.type == "raffle") {
        return <RaffleMarketplaceModal props={props.props} />;
      }
    }

    function AuctionMarketplaceModal(props) {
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
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text
                    ever since the 1500s.
                  </p>
                </div>
                <div>
                  <h5>How to cancel my bid?</h5>
                  <p>
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text
                    ever since the 1500s.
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
    function RaffleMarketplaceModal(props) {
      let item = props.props.item;
      const Desktop = useMediaQuery({ query: "(min-width: 769px)" });
      const Mobile = useMediaQuery({ query: "(max-width: 768.9px)" });
      const my_tickets = totalPlayers?.[wallet]?.amount;
      function RaffleWon(props) {
        return (
          <div className={styles.raffleEnded + " " + styles.fullWidth}>
            <div>
              <h4>RAFFLE ENDED</h4>
              <h4>
                <span>CONGRATULATIONS TO</span> {props.winner.toLowerCase()}
              </h4>
            </div>
          </div>
        );
      }
      return (
        <div className={styles.MarketplaceModal}>
          {Mobile && (
            <>
              <div className={styles.MarketplaceModalMobileTopSection}>
                <button
                  className={styles.stakeCloseBtn}
                  onClick={() => {
                    setShowMarketplaceModal(false);
                  }}
                >
                  <Image src={closeLeft_arrow} width="11px" height="17px" alt="Close" />
                </button>
                <h3>
                  {typeFrontFriendly} - {item.title}
                </h3>
              </div>
              <div className={styles.MarketplaceModalMobileInfoSection}>
                {item.winner ? (
                  <RaffleWon winner={item.winner} />
                ) : (
                  <>
                    <div>
                      <div>
                        <h4>Price</h4>
                        <b>{pricePerTicket}&nbsp;$TMT per ticket</b>
                      </div>
                    </div>
                    <div>
                      <div>
                        <h4>Time left</h4>
                        <b>
                          <CountdownTo finish_time={item.finish_time} />
                        </b>
                      </div>
                    </div>
                    <div>
                      <div>
                        <h4>Tickets purchased</h4>
                        <b>{totalTicketsPurchased}&nbsp;tickets</b>
                      </div>
                    </div>
                    <div>
                      <div>
                        <h4>Number of participants</h4>
                        <b>{totalPlayersCount}</b>
                      </div>
                    </div>
                  </>
                )}
                {totalPlayers?.[wallet]?.amount > 0 && (
                  <div className={styles.fullWidth}>
                    <div>
                      <h4>Tickets I purchased</h4>
                      <b>{my_tickets}</b>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
          <div className={styles.MarketplaceModalLeft}>
            <ProductSlider images_array={images_array} />
          </div>
          <div className={styles.MarketplaceModalRight}>
            {Desktop && (
              <>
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
                    {typeFrontFriendly} - {item.title}
                  </h3>
                </div>
                <div className={styles.MarketplaceModalRightSectionContainer}>
                  <div className={styles.MarketplaceModalRightSectionLeft}>
                    {item.winner ? (
                      <RaffleWon winner={item.winner} />
                    ) : (
                      <form className={styles.MarketplacePriceBid} onSubmit={handleBuyTickets}>
                        <div>
                          <h4>
                            Ticket price: <b>{pricePerTicket}&nbsp;$TMT per ticket</b>
                          </h4>
                        </div>
                        <div>
                          <h4>
                            Total tickets purchased: <b>{totalTicketsPurchased}&nbsp;tickets</b>
                          </h4>
                        </div>
                        <div>
                          <h4>
                            Number of participants: <b>{totalPlayersCount}&nbsp;players</b>
                          </h4>
                        </div>
                        <div>
                          <h4>
                            Time left:{" "}
                            <b>
                              <CountdownTo finish_time={item.finish_time} />
                            </b>
                          </h4>
                        </div>
                        <FulLWidthNumberForm />

                        <button className="red_button">PURCHASE</button>
                      </form>
                    )}
                    <div className={styles.stakingModalDescription}>
                      <h5>Description</h5>
                      <p>{item.description}</p>
                    </div>
                  </div>

                  <div className={styles.MarketplaceModalRightSectionRight}>
                    <BidHistory />
                  </div>
                </div>
              </>
            )}

            {Mobile && (
              <>
                <div className={styles.stakingModalDescription}>
                  <h5>Description</h5>
                  <p>{item.description}</p>
                </div>
                <BidHistory />

                <h5>Number of tickets</h5>
                <form className={styles.MarketplacePriceBid} onSubmit={handleBuyTickets}>
                  <FulLWidthNumberForm />
                  <button className="red_button">PURCHASE</button>
                </form>
              </>
            )}
          </div>
        </div>
      );
    }
    function FulLWidthNumberForm() {
      const [count, setCount] = useState(1);
      function Child() {
        const decrement = useCallback(() => setCount((oldCount) => oldCount - 1), []);
        const increment = useCallback(() => setCount((oldCount) => oldCount + 1), []);

        return (
          <div className={styles.fullWidthNumber}>
            <button type="button" onClick={(e) => decrement(e)}>
              -
            </button>
            <input type="number" name="ticket_amount" min="1" defaultValue={count} required />
            <button type="button" onClick={(e) => increment(e)}>
              +
            </button>
          </div>
        );
      }
      return <Child />;
    }
    function BidHistory() {
      const Desktop = useMediaQuery({ query: "(min-width: 769px)" });

      let arrayPlayers = Object.entries(totalPlayers);
      const sortedArr = arrayPlayers.sort((a, b) => {
        return b[1].amount - a[1].amount;
      });
      const slicedSortedArr = sortedArr.slice(0, 10);
      const my_tickets = totalPlayers?.[wallet]?.amount;

      return (
        <>
          {Desktop && totalPlayers?.[wallet]?.amount > 0 && (
            <div className={styles.TicketsIPurchased}>
              <h5>
                <span>Tickets I purchased:</span> {my_tickets} Tickets
              </h5>
            </div>
          )}

          <div className={styles.MarketplaceBidHistory}>
            <h5>Participants list</h5>
            <div>
              <div>
                <h4>Wallet</h4>
                <h4>Tickets</h4>
              </div>
            </div>
            <div>
              {slicedSortedArr.map((player, index) => {
                let account = player[0];
                let address = account.substring(0, 6) + "..." + account.substring(account.length - 4, account.length);
                return <ParticipantsList key={index} address={address} tickets={player[1].amount} />;
              })}
            </div>
          </div>
        </>
      );
    }

    function PhysicalMarketplaceModal(props) {
      const [count, setCount] = useState(1);

      function handlePhysicalItemBuy(event) {
        event.preventDefault();
        alert("buy physical item");
      }

      function decrement(e) {
        e.preventDefault();
        if (count > 1) {
          setCount(count - 1);
        }
      }
      function increment(e) {
        e.preventDefault();
        setCount(count + 1);
      }

      return (
        <div className={styles.MarketplaceModal + " " + styles.MarketplaceFiftyFifty}>
          <div className={styles.MarketplaceModalLeft}>
            <Image layout="fill" alt="" src={`${process.env.NEXT_PUBLIC_PREFIX}/images/${props.props.img}`} />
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
                <form className={styles.MarketplacePriceBid} onSubmit={handlePhysicalItemBuy}>
                  <div>
                    <h4>
                      Price: <b>{itemPrice}&nbsp;$TMT</b>
                    </h4>
                  </div>
                  <div>
                    <h4>
                      Total supply: <b>{totalSupplyPhysicalItem}&nbsp;items</b>
                    </h4>
                  </div>
                  <div>
                    <h4>
                      time left: <b>{human_readable_time_left}</b>
                    </h4>
                  </div>
                  <div className={styles.sizeAndQuantity}>
                    <select
                      required
                      name="item_size"
                      value={physicalItemSize}
                      onChange={(e) => {
                        setPhysicalItemSize(e.target.value);
                      }}
                    >
                      <option value="" selected disabled hidden>
                        size
                      </option>
                      <option value="XS">XS</option>
                      <option value="S">S</option>
                      <option value="M">M</option>
                      <option value="L">L</option>
                      <option value="XL">XL</option>
                    </select>
                    <div className={styles.fullWidthNumber + " " + styles.halfWidthNumber}>
                      <button onClick={(e) => decrement(e)}>-</button>
                      <input
                        type="number"
                        name="ticket_amount"
                        placeholder="1"
                        min="1"
                        value={count}
                        onChange={(e) => setCount(e.target.value)}
                        required
                      />
                      <button onClick={(e) => increment(e)}>+</button>
                    </div>
                  </div>

                  <button className="red_button">BUY NOW</button>
                </form>
                <div className={styles.stakingModalDescription}>
                  <h5>Description</h5>
                  <p>
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text
                    ever since the 1500s.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }
    return (
      <>
        <div className={styles.stakeModal + " " + styles.marketplaceModal}>
          {ShowCheckoutModal ? (
            <CheckoutModal props={props.props} /> //poate animatie aci
          ) : (
            <MarketplaceItemOnClick props={props.props} />
          )}
        </div>
      </>
      /*eslint-enable */
    );
  }

  // calculate difference between current unix time and item.finish_time
  return (
    //MarketplaceItemOnClick
    /*eslint-disable @next/next/no-img-element */
    <>
      <div className={styles.latestItemContainer}>
        <div>
          <h4 className={styles.latestItemTitle}>
            {typeFrontFriendly} - {item.title}
          </h4>
          <span>
            <picture style={{ height: "95%", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img alt="" src={`${process.env.NEXT_PUBLIC_PREFIX}/images/marketplace${images_array[0]}`} />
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
        {ShowMarketplaceModal && <MarketplaceModal props={props} />}
      </CSSTransitionGroup>
    </>
  );

  function BidHistory(props) {
    return (
      <div>
        <span>{props.address}</span>
        <span>{props.age}</span>
        <span>{props.amount}&nbsp;$TMT</span>
      </div>
    );
  }
  function ParticipantsList(props) {
    return (
      <div>
        <span>{props.address}</span>
        <span>{props.tickets}</span>
      </div>
    );
  }
}

function ProductsSliderArrow(props) {
  const { direction, onClick } = props;
  return (
    <div className={styles.products_arrow + ` products_arrow_${direction}`} onClick={onClick}>
      {/*  */}
      <Image objectFit="contain" layout="fill" src={`${process.env.NEXT_PUBLIC_PREFIX}/images/v2/products_slider_arrow.png`} alt={direction} />
    </div>
  );
}
const product_slider_options = {
  arrows: true,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  dots: true,
  dotsClass: "product-dots",
  infinite: true,
  speed: 700,
  autoplaySpeed: 3000,
  nextArrow: <ProductsSliderArrow direction={"right"} />,
  prevArrow: <ProductsSliderArrow direction={"left"} />,
};
export class ProductSlider extends Component {
  render() {
    let images_array = this.props.images_array;
    if (images_array.length === 1) {
      return (
        <div className={styles.product_single}>
          <Image priority layout="fill" objectFit="contain" alt="" src={`${process.env.NEXT_PUBLIC_PREFIX}/images/marketplace${images_array[0]}`} />
        </div>
      );
    }
    return (
      <div className={styles.product_slider}>
        <Slider {...product_slider_options}>
          {images_array.map((image, index) => (
            <div key={index}>
              <Image priority layout="fill" objectFit="contain" alt="" src={`${process.env.NEXT_PUBLIC_PREFIX}/images/marketplace${image}`} />
            </div>
          ))}
        </Slider>
      </div>
    );
  }
}
