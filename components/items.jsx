/* eslint-disable @next/next/no-img-element */
import styles from "../styles/items.module.css";
import Image from "next/image";
import ImageRaw from "next/future/image";
import { useEffect, useState } from "react";
import { CSSTransitionGroup } from 'react-transition-group' // ES6
import closeImg from "../public/images/close.svg";
import {Statsbox, WhiteStatsbox} from "../components/statsbox.jsx";
import NativeImage from 'next/future/image'
import inputNrImage from "../public/images/input_number.png";

export function MarketplaceItem(props){
    const [ShowMarketplaceModal, setShowMarketplaceModal] = useState(false);
    const [ShowCheckoutModal, setShowCheckoutModal] = useState(false);
    const [UserInputBidAmount, setUserInputBidAmount] = useState(undefined);
    const [ticketAmount, setTicketAmount] = useState(1);
    const [physicalItemSize, setPhysicalItemSize] = useState(undefined);
    const [physicalItemQuantity, setPhysicalItemQuantity] = useState(1);

    let userTotalTMT = 1000;
    let pricePerTicket = 50;//get this from props
    let price = 500;//get this dynamically from the database based on the title or w/e else from tabs.jsx
    let timeLeft = "10H:52M:12S";
    let cartTotalPrice = ticketAmount*pricePerTicket;
    let userTotalTMTAfterPurchase = userTotalTMT - cartTotalPrice;

    let totalTicketsPurchased = 120;
    let totalWinners = 20;

    let itemPrice = 50;
    let totalSupplyPhysicalItem = 120;


    useEffect(() => {
        if(UserInputBidAmount > 0){
            setShowCheckoutModal(true);
        }
    }, [UserInputBidAmount])

    useEffect(() => {
        if(ticketAmount >= 1){
            setShowCheckoutModal(true);
        }
    }, [ticketAmount])
    
    useEffect(() => {
        if(physicalItemQuantity >= 1){
            setShowCheckoutModal(true);
        }
    }, [physicalItemQuantity])


    let typeFrontFriendly;
    if(props.type === "auction"){
        typeFrontFriendly = "Auction"
    }
    if(props.type === "buy_now"){
        typeFrontFriendly = "BUY NOW"
    }
    if(props.type === "raffle"){
        typeFrontFriendly = "RAFFLE"
    }



    function handleUserBid(props){
        console.log(props.props)
        alert('Bid amount: '+UserInputBidAmount+" for "+props.props.title)
    }
    function handleMarketplaceBid(event){
        event.preventDefault()
        let bid_amount = event.target.bid_amount.value;
        setUserInputBidAmount(bid_amount);
    }
    function handleBuyTickets(event){
        event.preventDefault()
        setTicketAmount(event.target.ticket_amount.value);
    }



    function marketplaceItemCTA(title){
        console.log(typeFrontFriendly+" "+title)
        setShowMarketplaceModal(true); //after logic is implemented, hide item from wallet
        setShowCheckoutModal(false)
    }
    function MarketplaceModal(props){
       
        function CheckoutModal(props){//redo the front
            console.log(props)

            if(props.props.type == "auction"){
                return (<AuctionModal props={props.props} />)
            }
            if(props.props.type == "buy_now"){
                return (<BuyNowModal props={props.props} />)
            }
            if(props.props.type == "raffle"){
                return (<RaffleModal props={props.props} />)
            }
            
            function AuctionModal(props){
                return (
                    <div className={styles.checkoutModal}>
                        <h2>Checkout</h2>
                        <button className={styles.stakeCloseBtn} onClick={()=>{setShowCheckoutModal(false)}}>
                            <Image src={closeImg} width="24px" height="24px" alt="Close"/>
                        </button>
                        <div>
                            <span>
                                <h4>MY TMT available for purchase:</h4>
                                <h4>{userTotalTMT} TMT</h4>
                            </span>
                            <span>
                                <h4>My bid:</h4>
                                <h4>{UserInputBidAmount} TMT</h4>
                            </span>
                            <hr/>
                            <span>
                                <h4>Amount of TMT you will have left after the bidding:</h4>
                                <h4>400 TMT</h4>
                            </span>

                            <button className={styles.stakeButtons+" red_button"} onClick={()=>{handleUserBid(props)}}>PLACE MY BID</button>
                        </div>
                </div>
                )
            }
            function BuyNowModal(props){//physical item
                return (
                    <div className={styles.checkoutModal}>
                        <h2>Checkout</h2>
                        <button className={styles.stakeCloseBtn} onClick={()=>{setShowCheckoutModal(false)}}>
                            <Image src={closeImg} width="24px" height="24px" alt="Close"/>
                        </button>
                        <div>
                            <span>
                                <h4>adresa plm:</h4>
                                <h4>{userTotalTMT} TMT</h4>
                            </span>
                            <span>
                                <h4>My bid:</h4>
                                <h4>{UserInputBidAmount} TMT</h4>
                            </span>
                            <hr/>
                            <span>
                                <h4>Amount of TMT you will have left after the bidding:</h4>
                                <h4>400 TMT</h4>
                            </span>

                            <button className={styles.stakeButtons+" red_button"} onClick={()=>{handleRaffleBuy(props)}}>PAY WITH TMT</button>
                        </div>
                    </div>
                )
            }

            function RaffleModal(props){
                return (
                    <div className={styles.checkoutModal}>
                        <h2>Checkout</h2>
                        <button className={styles.stakeCloseBtn} onClick={()=>{setShowCheckoutModal(false)}}>
                            <Image src={closeImg} width="24px" height="24px" alt="Close"/>
                        </button>
                        <div>
                            <span>
                                <h4>MY TMT available for purchase:</h4>
                                <h4>{userTotalTMT} TMT</h4>
                            </span>
                            <span>
                                <h4>Price per ticket:</h4>
                                <h4>{pricePerTicket} TMT</h4>
                            </span>
                            <span>
                                <h4>Total tickets / TMT amount:</h4>
                                <h4>{ticketAmount}&nbsp;TMT / {cartTotalPrice}&nbsp;TMT</h4>
                            </span>
                            <hr/>
                            <span>
                                <h4>Amount of TMT you will have left after the bidding:</h4>
                                <h4>{userTotalTMTAfterPurchase} TMT</h4>
                            </span>

                            <button className={styles.stakeButtons+" red_button"} onClick={()=>{handleUserBid(props)}}>PAY WITH TMT</button>
                        </div>
                </div>
                )
            }

        }
        function MarketplaceItemOnClick(props){
            if(props.props.type == "auction"){
                return (<AuctionMarketplaceModal props={props.props} />)
            }
            if(props.props.type == "buy_now"){ //PHYSICAL ITEM
                return (<PhysicalMarketplaceModal props={props.props} />)
            }
            if(props.props.type == "raffle"){
                return (<RaffleMarketplaceModal props={props.props} />)
            }
        }

        function AuctionMarketplaceModal(props){
            return (<div className={styles.MarketplaceModal}>
                <div className={styles.MarketplaceModalLeft}>
                    <ImageRaw alt="" src={`${process.env.NEXT_PUBLIC_PREFIX}/images/staking/${props.props.img}.png`} />
                </div>
                <div className={styles.MarketplaceModalRight}>
                    <button className={styles.stakeCloseBtn} onClick={()=>{setShowMarketplaceModal(false)}}>
                        <Image src={closeImg} width="24px" height="24px" alt="Close"/>
                    </button>

                    <div><h3>{typeFrontFriendly} - {props.props.title}</h3></div>

                    <div className={styles.MarketplaceModalRightSectionContainer}>
                        <div className={styles.MarketplaceModalRightSectionLeft}>
                            <form className={styles.MarketplacePriceBid} onSubmit={handleMarketplaceBid}>
                                <div>
                                    <h4>START PRICE: <b>{price}&nbsp;TMT</b></h4>
                                    <h4>TIME LEFT: <b>{timeLeft}</b></h4>
                                </div>
                                <label>BID AMOUNT: 
                                    <input type="number" name="bid_amount" placeholder={price} min={price} defaultValue={UserInputBidAmount} required />
                                    <Image src={inputNrImage} alt="" />    
                                </label>
                                <button className="red_button">BID NOW</button>
                            </form>
                            <div className={styles.traitsContainer+ " statsboxContainer"}>
                                <Statsbox title="background" value="Green 13.95%" />
                                <Statsbox title="fur" value="Luna 1.14%" />
                                <Statsbox title="clothes" value="Orange Puffer 4.80%" />
                                <Statsbox title="mouth" value="Handlebars 2.34%" />
                                <Statsbox title="eyes" value="Luna Tattoo 1.83%" />
                                <Statsbox title="hat" value="Hoops 4.29%" />
                            </div>
                            <div className={styles.stakingModalDescription}>
                                <h5>Description</h5>
                                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s.</p> 
                            </div>
                            <div>
                                <h5>How to cancel my bid?</h5>
                                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s.</p>
                            </div>
                        </div>

                        <div className={styles.MarketplaceModalRightSectionRight}>
                            <div className='statsboxContainer'>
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
            </div>)
        }
        function RaffleMarketplaceModal(props){
            const [count,setCount] = useState(1);
            function decrement(e){
                e.preventDefault();
                if(count > 1){
                    setCount(count-1)
                }
            }
            function increment(e){
                e.preventDefault();
                setCount(count+1)
            }

            return (<div className={styles.MarketplaceModal}>
                <div className={styles.MarketplaceModalLeft}>
                    <ImageRaw alt="" src={`${process.env.NEXT_PUBLIC_PREFIX}/images/staking/${props.props.img}.png`} />
                </div>
                <div className={styles.MarketplaceModalRight}>
                    <button className={styles.stakeCloseBtn} onClick={()=>{setShowMarketplaceModal(false)}}>
                        <Image src={closeImg} width="24px" height="24px" alt="Close"/>
                    </button>

                    <div><h3>{typeFrontFriendly} - {props.props.title}</h3></div>

                    <div className={styles.MarketplaceModalRightSectionContainer}>
                        <div className={styles.MarketplaceModalRightSectionLeft}>
                            <form className={styles.MarketplacePriceBid} onSubmit={handleBuyTickets}>
                                <div>
                                    <h4>PRICE: <b>{pricePerTicket}&nbsp;TMT per ticket</b></h4>
                                </div>
                                <div>
                                    <h4>Total tickets purchased: <b>{totalTicketsPurchased}&nbsp;tickets</b></h4>
                                </div>
                                <div>
                                    <h4>Number of winners: <b>{totalWinners}&nbsp;winners</b></h4>
                                </div>
                                <div>
                                    <h4>time left: <b>{timeLeft}</b></h4>
                                </div>
                                <div className={styles.fullWidthNumber}>
                                    <button onClick={(e)=>decrement(e)}>-</button>
                                    <input type="number" name="ticket_amount" placeholder='1' min='1' defaultValue={count} required />
                                    <button onClick={(e)=>increment(e)}>+</button>
                                </div>
                                
                                <button className="red_button">BUY TICKETS</button>
                            </form>
                            <div className={styles.stakingModalDescription}>
                                <h5>Description</h5>
                                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s.</p> 
                            </div>
                        </div>

                        <div className={styles.MarketplaceModalRightSectionRight}>
                            <div className={styles.MarketplaceBidHistory}>
                                <h5>Participants list</h5>
                                <div>
                                    <div>
                                        <h4>WALLET</h4>
                                        <h4>ENTRIES</h4>
                                        <h4>CLAIM</h4></div>
                                    </div>
                                <div>
                                    <ParticipantsList address="DQHU....2Q2a" entries="1"  claimed="CLAIMED" />
                                    <ParticipantsList address="DQHU....2Q2a" entries="12" claimed="CLAIMED" />
                                    <ParticipantsList address="DQHU....2Q2a" entries="41" claimed="CLAIMED" />
                                    <ParticipantsList address="DQHU....2Q2a" entries="51" claimed="CLAIMED" />
                                    <ParticipantsList address="DQHU....2Q2a" entries="15" claimed="CLAIMED" />
                                    <ParticipantsList address="DQHU....2Q2a" entries="12" claimed="CLAIMED" />
                                    <ParticipantsList address="DQHU....2Q2a" entries="11" claimed="CLAIMED" />
                                    <ParticipantsList address="DQHU....2Q2a" entries="17" claimed="CLAIMED" />
                                    <ParticipantsList address="DQHU....2Q2a" entries="19" claimed="CLAIMED" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>)
        }

        function PhysicalMarketplaceModal(props){
            const [count,setCount] = useState(1);

            function handlePhysicalItemBuy(event){
                event.preventDefault();
                alert('buy physical item')
            }

            function decrement(e){
                e.preventDefault();
                if(count > 1){
                    setCount(count-1)
                }
            }
            function increment(e){
                e.preventDefault();
                setCount(count+1)
                console.log(count)
            }

            return (
            <div className={styles.MarketplaceModal+" "+styles.MarketplaceFiftyFifty}>
                <div className={styles.MarketplaceModalLeft}>
                    <ImageRaw alt="" src={`${process.env.NEXT_PUBLIC_PREFIX}/images/staking/${props.props.img}.png`} />
                </div>
                <div className={styles.MarketplaceModalRight}>
                    <button className={styles.stakeCloseBtn} onClick={()=>{setShowMarketplaceModal(false)}}>
                        <Image src={closeImg} width="24px" height="24px" alt="Close"/>
                    </button>

                    <div><h3>{typeFrontFriendly} - {props.props.title}</h3></div>

                    <div className={styles.MarketplaceModalRightSectionContainer}>
                        <div className={styles.MarketplaceModalRightSectionLeft}>
                            <form className={styles.MarketplacePriceBid} onSubmit={handlePhysicalItemBuy}>
                                <div>
                                    <h4>Price: <b>{itemPrice}&nbsp;TMT</b></h4>
                                </div>
                                <div>
                                    <h4>Total supply: <b>{totalSupplyPhysicalItem}&nbsp;items</b></h4>
                                </div>
                                <div>
                                    <h4>time left: <b>{timeLeft}</b></h4>
                                </div>
                                <div className={styles.sizeAndQuantity}>
                                    <select required name="item_size" 
                                        value={physicalItemSize}
                                        onChange={(e)=>{setPhysicalItemSize(e.target.value)}}
                                    >
                                        <option value="" selected disabled hidden>size</option>
                                        <option value="XS" >XS</option>
                                        <option value="S"  >S</option>
                                        <option value="M"  >M</option>
                                        <option value="L"  >L</option>
                                        <option value="XL" >XL</option>
                                    </select>
                                    <div className={styles.fullWidthNumber+" "+styles.halfWidthNumber}>
                                        <button onClick={(e)=>decrement(e)}>-</button>
                                        <input type="number" name="ticket_amount" placeholder='1' min='1' value={count} onChange={(e)=>setCount(e.target.value)} required />
                                        <button onClick={(e)=>increment(e)}>+</button>
                                    </div>
                                </div>
                                
                                <button className="red_button">BUY NOW</button>
                            </form>
                            <div className={styles.stakingModalDescription}>
                                <h5>Description</h5>
                                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s.</p> 
                            </div>
                        </div>
                    </div>
                </div>
            </div>)
        }
        return(
                <>
                <div className={styles.stakeModal}>
               
                    {ShowCheckoutModal ? 
                    <CheckoutModal  props={props.props}/> //poate animatie aci
                    :
                    <MarketplaceItemOnClick props={props.props} />
                    }   
                </div>
                </>
            /*eslint-enable */
        )
    }

    return (//MarketplaceItemOnClick
        /*eslint-disable @next/next/no-img-element */
        <>
            <div className={styles.latestItemContainer}>
                <div>
                    <h4 className={styles.latestItemTitle}>{typeFrontFriendly} - {props.title}</h4>
                    <span>
                        <picture>
                            <img alt="" src={`${process.env.NEXT_PUBLIC_PREFIX}/images/staking/${props.img}.png`} />
                        </picture>
                    </span>
                    <h5>Price: <b>50&nbsp;TMT min entry</b></h5>
                    <h5>Current bid: <b>120&nbsp;TMT</b></h5>
                    <h5>Time left: <b>10H:52M:12S</b></h5>
                    {props.type === "auction" && <button onClick={()=>marketplaceItemCTA(props.title)}>Bid</button>}
                    {props.type === "buy_now" && <button onClick={()=>marketplaceItemCTA(props.title)}>PURCHASE</button>}
                    {props.type === "raffle"  && <button onClick={()=>marketplaceItemCTA(props.title)}>ENTER</button>}
                </div>
            </div>
            <CSSTransitionGroup
                transitionName="animation"
                transitionEnterTimeout={300}
                transitionLeaveTimeout={300}>
                {ShowMarketplaceModal && <MarketplaceModal props={props} />}
            </CSSTransitionGroup>
        </>
    )

    function BidHistory(props){
        return (
            <div>
                <span>{props.address}</span>
                <span>{props.age}</span>
                <span>{props.amount}&nbsp;TMT</span>
            </div>
        )
    }
    function ParticipantsList(props){
        return (
            <div>
                <span>{props.address}</span>
                <span>{props.entries}</span>
                <span>{props.claimed}</span>
            </div>
        )
    }
}