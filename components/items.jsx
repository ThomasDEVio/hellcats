/* eslint-disable @next/next/no-img-element */
import styles from "../styles/items.module.css";
import Image from "next/image";
import { useEffect, useState } from "react";
import { CSSTransitionGroup } from 'react-transition-group' // ES6
import closeImg from "../public/images/close.svg";
import {Statsbox, WhiteStatsbox} from "../components/statsbox.jsx";
import NativeImage from 'next/future/image'

     
export function LatestItem(props){
    return (
   
        <div className={styles.latestItemContainer}>
            <div>
                <h4 className={styles.latestItemTitle}>{props.title}</h4>
                <picture>
                    <img alt="" src={`${process.env.NEXT_PUBLIC_PREFIX}/images/staking/${props.img}.png`} />
                </picture>
                <h4 className={styles.latestItemSubtitle}>{props.subtitle}</h4>
            </div>
        </div>
   
    )
}

export function WalletItem(props){
    const [showStaked, setShowStaked] = useState(false);
    let image_src = `${process.env.NEXT_PUBLIC_PREFIX}/images/staking/${props.img}.png`;

    function stake(title){
        // alert('stake '+title+image_src)
        setShowStaked(true); //after logic is implemented, hide item from wallet
    }
    function StakeModal(){
        setTimeout(() => {
            setShowStaked(false);
        }, 3000)
        return (
            <div className={styles.stakeModal}>
                <div className={styles.latestItemContainer}>
                    <div>
                        <h4 className={styles.latestItemTitle}>{props.title}</h4>
                        <picture>
                            <img alt="" src={image_src} />
                        </picture>
                        <h6>STAKED SUCCESSFULLY</h6>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <>
            <div className={styles.latestItemContainer}>
                <div>
                    <h4 className={styles.latestItemTitle}>{props.title}</h4>
                    <picture>
                        <img alt="" src={image_src} />
                    </picture>
                    <button onClick={()=>stake(props.title,image_src)}>Stake</button>
                </div>
            </div>
            <CSSTransitionGroup
                transitionName="animation"
                transitionEnterTimeout={300}
                transitionLeaveTimeout={300}>
                {showStaked && <StakeModal />}
            </CSSTransitionGroup>
            
        </>
    )
}
export function StakedItem(props){
    const [showUnstaked, setShowUnstaked] = useState(false);
    let image_src = `${process.env.NEXT_PUBLIC_PREFIX}/images/staking/${props.img}.png`;

    function unstakeModal(title){
        setShowUnstaked(true); //after logic is implemented, hide item from wallet
        //add logic here
    }
    function unstakeLogic(){
        alert('unstake logic')
        setShowUnstaked(false); //after logic is implemented, hide item from wallet
    }
    function UnstakeModal(){
        return (
            <div className={styles.stakeModal}>
                <div className={styles.unstakeModal}>
                    <button className={styles.stakeCloseBtn} onClick={()=>{setShowUnstaked(false)}}>
                        <Image src={closeImg} width="24px" height="24px" alt="Close"/>
                    </button>
                    <h2>UNSTAKING NOTIFICATION</h2>
                    <p>If you continue the ustaking process, you will lose all the loyalty points that the same NFT has accumulated for you up to that point. As a result you will see the total number of points you have decreases for this&nbsp;reason.</p>
                    <button className={styles.stakeButtons+" red_button"} onClick={()=>{setShowUnstaked(false)}}>CANCEL</button>
                    <button className={styles.stakeButtons+" red_button"} onClick={()=>{unstakeLogic()}}>UNSTAKE</button>
                </div>
            </div>
        )
    }
    return (
        <>
            <div className={styles.latestItemContainer}>
                <div>
                    <h4 className={styles.latestItemTitle}>{props.title}</h4>
                    <picture>
                        <img alt="" src={`${process.env.NEXT_PUBLIC_PREFIX}/images/staking/${props.img}.png`} />
                    </picture>
                    <h5>Total days in staking: <b>20 days</b></h5>
                    <h5>Accumulated points: <b>3&nbsp;TMT</b></h5>
                    <h5>Total cap points per NFT: <b>30&nbsp;TMT</b></h5>
                    <button onClick={()=>unstakeModal(props.title)}>unStake</button>
                </div>
            </div>

            <CSSTransitionGroup
                transitionName="animation"
                transitionEnterTimeout={300}
                transitionLeaveTimeout={300}>
                {showUnstaked && <UnstakeModal />}
            </CSSTransitionGroup>
        </>
    )
}
export function MarketplaceItem(props){
    const [ShowMarketplaceModal, setShowMarketplaceModal] = useState(false);
    const [ShowCheckoutModal, setShowCheckoutModal] = useState(false);
    const [UserInputBidAmount, setUserInputBidAmount] = useState(undefined);

    function handleUserBid(props){
        console.log(props.props)
        alert('Bid amount: '+UserInputBidAmount+" for "+props.props.title)
    }

    useEffect(() => {
        if(UserInputBidAmount > 0){
            setShowCheckoutModal(true);
        }
    }, [UserInputBidAmount])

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

    function bid(title){
        // alert('bid '+title)
        setShowMarketplaceModal(true); //after logic is implemented, hide item from wallet
    }
    function MarketplaceModal(props){
        let price = 500;//get this dynamically from the database based on the title or w/e else from tabs.jsx
        let timeLeft = "10H:52M:12S";

        function handleMarketplaceBid(event){
            event.preventDefault()
            let bid_amount = event.target.bid_amount.value;
            setUserInputBidAmount(bid_amount);
            setShowCheckoutModal(true);
        }
        function handleBuyTickets(event){
            event.preventDefault()
            let ticketAmount = event.target.ticket_amount.value;
            alert('buy tickets');
            setShowCheckoutModal(true);
        }

        function CheckoutModal(props){//redo the front
            console.log('IACISDCSDF')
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
                                <h4>1000 TMT</h4>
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
                                <h4>MY TMT available for purchase:</h4>
                                <h4>1000 TMT</h4>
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
            function RaffleModal(props){
                return (
                    <div className={styles.checkoutModal}>
                        <h2>Checkout raffle</h2>
                        <button className={styles.stakeCloseBtn} onClick={()=>{setShowCheckoutModal(false)}}>
                            <Image src={closeImg} width="24px" height="24px" alt="Close"/>
                        </button>
                        <div>
                            <span>
                                <h4>MY TMT available for purchase:</h4>
                                <h4>1000 TMT</h4>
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

        }
        function MarketplaceItemOnClick(props){
            if(props.props.type == "auction"){
                return (<AuctionMarketplaceModal props={props.props} />)
            }
            // if(props.props.type == "buy_now"){ PHYSICAL ITEM
            //     return (<RaffleMarketplaceModal props={props.props} />)
            // }
            if(props.props.type == "raffle"){
                return (<RaffleMarketplaceModal props={props.props} />)
            }
        }

        function AuctionMarketplaceModal(props){
            return (<div className={styles.MarketplaceModal}>
                <div className={styles.MarketplaceModalLeft}>
                    <img layout='raw' alt="" src={`${process.env.NEXT_PUBLIC_PREFIX}/images/staking/${props.props.img}.png`} />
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
                                <label>BID AMOUNT: <input type="number" name="bid_amount" placeholder={price} min={price} value={UserInputBidAmount} required /></label>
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
                            <div>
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
            return (<div className={styles.MarketplaceModal}>
                <div className={styles.MarketplaceModalLeft}>
                    <img layout='raw' alt="" src={`${process.env.NEXT_PUBLIC_PREFIX}/images/staking/${props.props.img}.png`} />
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
                                    <h4>PRICE: <b>{price}&nbsp;TMT per ticket</b></h4>
                                    <h4>TIME LEFT: <b>{timeLeft}</b></h4>
                                </div>
                                <label>BID AMOUNT: <input type="number" name="ticket_amount" placeholder={price} min={price} value={UserInputBidAmount} required /></label>
                                <button className="red_button">BID NOW</button>
                            </form>

                            <div>
                                <h5>Description</h5>
                                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s.</p> 
                            </div>
    
                        </div>

                        <div className={styles.MarketplaceModalRightSectionRight}>
                            <div className={styles.MarketplaceBidHistory}>
                                <h5>Participants list</h5>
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
    return (
        /*eslint-disable @next/next/no-img-element */
        <>
            <div className={styles.latestItemContainer}>
                <div>
                    <h4 className={styles.latestItemTitle}>{typeFrontFriendly} - {props.title}</h4>
                    <picture>
                        <img alt="" src={`${process.env.NEXT_PUBLIC_PREFIX}/images/staking/${props.img}.png`} />
                    </picture>
                    <h5>Price: <b>50&nbsp;TMT min entry</b></h5>
                    <h5>Current bid: <b>120&nbsp;TMT</b></h5>
                    <h5>Time left: <b>10H:52M:12S</b></h5>
                    {props.type === "auction" && <button onClick={()=>bid(props.title)}>Bid</button>}
                    {props.type === "buy_now" && <button onClick={()=>bid(props.title)}>PURCHASE</button>}
                    {props.type === "raffle" && <button onClick={()=>bid(props.title)}>ENTER</button>}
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
            // <div>{props.address+" "+props.age+" "+props.amount}</div>

            <div>
                <span>{props.address}</span>
                <span>{props.age}</span>
                <span>{props.amount}&nbsp;TMT</span>
            </div>
        )
    }
}