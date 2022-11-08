/* eslint-disable @next/next/no-img-element */
import { CSSTransitionGroup } from "react-transition-group"; // ES6
import styles from "../styles/items.module.css";
import { useState, useContext, useEffect } from "react";
import { WalletContext } from "../components/walletContext";
import { useMediaQuery } from "react-responsive";
import UnstakeModal from "./UnstakeModal";
import StakeModal from "./StakeModal";
import { useRouter } from "next/router";

export function WalletItem(props) {
  let WalletFromContext = useContext(WalletContext);
  let wallet = WalletFromContext.account;
  const [showUnstakedModal, setShowUnstakedModal] = useState(false);
  const Desktop = useMediaQuery({ query: "(min-width: 1000px)" });
  const Mobile = useMediaQuery({ query: "(max-width: 999.9px)" });
  const router = useRouter();
  const [showStakedModal, setShowStakedModal] = useState(false);
  const [staked, setStaked] = useState(props.staked);

  async function stake(title) {
    try {
      await fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/stakeNFTs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          wallet: wallet,
          nft: title,
        }),
      })
        .then((response) => response.json())
        .then((data) => {
          console.log("Response:", data);
          if (data.search("already") != -1) {
            router.reload(window.location.pathname);
            return;
          }
          if (data.search("Error") != -1) {
            WalletFromContext.setAccount("disconnected");
            router.reload(window.location.pathname);
            return;
          }
          setShowStakedModal(true);
          setStaked(true);
        });
    } catch (e) {
      alert('Error staking @ File support ticket on Discord please!')
      console.log(e);
    }
  }

  return (
    <>
      <div className={styles.latestItemContainer + " " + styles.walletItem}>
        <div>
          <h4 className={styles.latestItemTitle}>{props.title}</h4>
          <div>
            <picture>
              <img alt="" src={props.img} />
            </picture>
            {staked ? (
              <button
                className={styles.stakeButtons}
                onClick={() => {
                  setShowUnstakedModal(true);
                }}
              >
                UNSTAKE
              </button>
            ) : (
              <button
                className={styles.stakeButtons}
                onClick={() => {
                  stake(props.title);
                }}
              >
                STAKE
              </button>
            )}
          </div>
        </div>
      </div>

      {Desktop && (
        <CSSTransitionGroup transitionName="animation" transitionEnterTimeout={300} transitionLeaveTimeout={300}>
          {showStakedModal && (
            <StakeModal title={props.title} img={props.img} setShowStakedModal={setShowStakedModal} />
          )}
        </CSSTransitionGroup>
      )}
      {Mobile && (
        <>
          {showStakedModal && (
            <StakeModal title={props.title} img={props.img} setShowStakedModal={setShowStakedModal} />
          )}
        </>
      )}

      {Desktop && (
        <CSSTransitionGroup transitionName="animation" transitionEnterTimeout={300} transitionLeaveTimeout={300}>
          {showUnstakedModal && (
            <UnstakeModal title={props.title} setStaked={setStaked} setShowUnstakedModal={setShowUnstakedModal} />
          )}
        </CSSTransitionGroup>
      )}
      {Mobile && (
        <>
          {showUnstakedModal && (
            <UnstakeModal title={props.title} setStaked={setStaked} setShowUnstakedModal={setShowUnstakedModal} />
          )}
        </>
      )}
    </>
  );
}
