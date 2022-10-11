/* eslint-disable @next/next/no-img-element */
import styles from "../styles/items.module.css";
import Image from "next/image";
import { CSSTransitionGroup } from 'react-transition-group' // ES6
import { useState } from "react";
import closeImg from "../public/images/close.svg";

export function StakedItem(props){
    const [showUnstaked, setShowUnstaked] = useState(false);
    let image_src = `${process.env.NEXT_PUBLIC_PREFIX}/images/staking/${props.img}.png`;

    function unstakeLogic(props){
        alert('unstake '+props.title)// add logic here
        setShowUnstaked(false); //after logic is implemented, hide item from wallet
    }
    function UnstakeModal(title){
        return (
            <div className={styles.stakeModal}>
                <div className={styles.unstakeModal}>
                    <button className={styles.stakeCloseBtn} onClick={()=>{setShowUnstaked(false)}}>
                        <Image src={closeImg} width="24px" height="24px" alt="Close"/>
                    </button>
                    <h2>UNSTAKING NOTIFICATION</h2>
                    <p>If you continue the ustaking process, you will lose all the loyalty points that the same NFT has accumulated for you up to that point. As a result you will see the total number of points you have decreases for this&nbsp;reason.</p>
                    <button className={styles.stakeButtons+" red_button"} onClick={()=>{setShowUnstaked(false)}}>CANCEL</button>
                    <button className={styles.stakeButtons+" red_button"} onClick={()=>{unstakeLogic(title)}}>UNSTAKE</button>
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
                    <button onClick={()=>setShowUnstaked(true)}>unStake</button>
                </div>
            </div>

            <CSSTransitionGroup
                transitionName="animation"
                transitionEnterTimeout={300}
                transitionLeaveTimeout={300}>
                {showUnstaked && <UnstakeModal title={props.title} />}
            </CSSTransitionGroup>
        </>
    )
}