import styles from "../styles/items.module.css";
import Image from "next/image";

export function LatestItem(props){
    return (
        /*eslint-disable */
        <div className={styles.latestItemContainer}>
            <div>
                <h4 className={styles.latestItemTitle}>{props.title}</h4>
                <picture>
                    <img alt="" src={`${process.env.NEXT_PUBLIC_PREFIX}/images/staking/${props.img}.png`} />
                </picture>
                <h4 className={styles.latestItemSubtitle}>{props.subtitle}</h4>
            </div>
        </div>
        /*eslint-enable */
    )
}

export function WalletItem(props){
    function stake(title){
        alert('stake '+title)
    }
    return (
        /*eslint-disable */
        <div className={styles.latestItemContainer}>
            <div>
                <h4 className={styles.latestItemTitle}>{props.title}</h4>
                <picture>
                    <img alt="" src={`${process.env.NEXT_PUBLIC_PREFIX}/images/staking/${props.img}.png`} />
                </picture>
                <button onClick={()=>stake(props.title)}>Stake</button>
            </div>
        </div>
        /*eslint-enable */
    )
}
export function StakedItem(props){
    function unstake(title){
        alert('stake '+title)
    }
    return (
        /*eslint-disable */
        <div className={styles.latestItemContainer}>
            <div>
                <h4 className={styles.latestItemTitle}>{props.title}</h4>
                <picture>
                    <img alt="" src={`${process.env.NEXT_PUBLIC_PREFIX}/images/staking/${props.img}.png`} />
                </picture>
                <button onClick={()=>unstake(props.title)}>unStake</button>
            </div>
        </div>
        /*eslint-enable */
    )
}