/* eslint-disable @next/next/no-img-element */
import styles from "../styles/items.module.css";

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