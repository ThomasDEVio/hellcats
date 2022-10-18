/* eslint-disable @next/next/no-img-element */
import { CSSTransitionGroup } from 'react-transition-group' // ES6
import styles from "../styles/items.module.css";
import Image from "next/image";
import { useState, useContext, useEffect } from 'react';
import { WalletContext } from "../components/walletContext";
import { useMediaQuery } from 'react-responsive';
import closeImg from "../public/images/close.svg";

export function WalletItem(props){
    let WalletFromContext = useContext(WalletContext);
    let wallet = WalletFromContext.account;
    const [showUnstaked, setShowUnstaked] = useState(false);
    const Desktop = useMediaQuery({ query: "(min-width: 1000px)" });
    const Mobile = useMediaQuery({ query: "(max-width: 999.9px)" });

    const [showStaked, setShowStaked] = useState(false);
    const [staked, setStaked] = useState(props.staked);
    let image_src = props.img;

    useEffect(() => {
        console.log('staked status schanged')
        console.log(props.staked)
    }, [staked,props.staked]);

    async function stake(title){
        await fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/stakeNFTs", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                "wallet": wallet,
                "nft": title,
            }),
        })
        .then(response => response.json())
        .then(data => {
            console.log('Success:', data);
            if(data.search("already") != -1){
                alert('Already staked')
                return;
            }
            setShowStaked(true); 
            setStaked(true)
        });
    }
    function StakeModal(){
        useEffect(() => {
            const hide_modal = setTimeout(() => setShowStaked(false), 2000);
        
            return () => {
              clearTimeout(hide_modal);
            };
          }, []);
        return (
            <div className={styles.stakeModal}>
                <div className={styles.latestItemContainer+" "+styles.stakeConfirmation}>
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


    async function unstake(title){
        await fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/unstakeNFTs", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                "wallet": wallet,
                "nft": title,
            }),
        })
        .then(response => response.json())
        .then(data => {
            console.log('Success:', data);
            if(data.search("Unstaked") != -1){
                setStaked(false)
            }
        });
    }
    async function unstakeLogic(props){
        unstake(props.title);
        setShowUnstaked(false); 
    }
    function UnstakeModal(title){
        return (
            <div className={styles.stakeModal}>
                <div className={styles.unstakeModal}>
                    <button className={styles.stakeCloseBtn} onClick={()=>{setShowUnstaked(false)}}>
                        <Image src={closeImg} width="24px" height="24px" alt="Close"/>
                    </button>
                    <h2><b>NOTIFICATION</b> UNSTAKING</h2>
                    <p>If you continue the ustaking process, you will lose all the loyalty points that the same NFT has accumulated for you up to that point. As a result you will see the total number of points you have decreases for this&nbsp;reason.</p>
                    <button className={styles.stakeButtons+" red_button"} onClick={()=>{setShowUnstaked(false)}}>CANCEL</button>
                    <button className={styles.stakeButtons+" red_button"} onClick={()=>{unstakeLogic(title)}}>UNSTAKE</button>
                </div>
            </div>
        )
    }

    return (
        <>
            <div className={styles.latestItemContainer+" "+styles.walletItem}>
                <div>
                    <h4 className={styles.latestItemTitle}>{props.title}</h4>
                    <div>
                        <picture>
                            <img alt="" src={image_src} />
                        </picture>
                        {staked ? 
                            <button className={styles.stakeButtons} onClick={()=>{setShowUnstaked(true)}}>UNSTAKE</button>
                            :
                            <button className={styles.stakeButtons} onClick={()=>{stake(props.title)}}>STAKE</button>
                        }
                        
                    </div>
                </div>
            </div>

            {Desktop && 
            <CSSTransitionGroup
                transitionName="animation"
                transitionEnterTimeout={300}
                transitionLeaveTimeout={300}>
                {showStaked && <StakeModal />}
            </CSSTransitionGroup>}
            {Mobile && <>{showStaked && <StakeModal />}</>} 

            {Desktop && <CSSTransitionGroup
                transitionName="animation"
                transitionEnterTimeout={300}
                transitionLeaveTimeout={300}>
                {showUnstaked && <UnstakeModal title={props.title} />}
            </CSSTransitionGroup>}
            {Mobile && <>{showUnstaked && <UnstakeModal title={props.title} />}</>}
            
        </>
    )
}