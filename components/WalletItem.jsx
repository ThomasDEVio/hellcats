/* eslint-disable @next/next/no-img-element */
import { CSSTransitionGroup } from 'react-transition-group' // ES6
import styles from "../styles/items.module.css";
import { useState } from 'react';

export function WalletItem(props){
    const [showStaked, setShowStaked] = useState(false);
    let image_src = props.img;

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
                    <div>
                        <picture>
                            <img alt="" src={image_src} />
                        </picture>
                        <button onClick={()=>stake(props.title,image_src)}>Stake</button>
                    </div>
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