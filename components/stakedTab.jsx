import { StakedItem } from "./StakedItem.jsx";
import { useState, useContext, useEffect } from "react";
import { WalletContext } from "./walletContext";
import styles from "../styles/tabs.module.css";
import { useMediaQuery } from "react-responsive";
import { UnstakeAll } from "./UnstakeModal";
import { CSSTransitionGroup } from "react-transition-group"; // ES6
import router from "next/router.js";

export default function StakedTab() {
  const [stakedData, setStakedData] = useState([]);
  const [showStaked, setShowStaked] = useState(false);
  const [isWalletEmpty, setIsWalletEmpty] = useState();
  const [showUnstakedModal, setShowUnstakedModal] = useState(false);

  let WalletFromContext = useContext(WalletContext);
  let wallet = WalletFromContext.account;
  const Desktop = useMediaQuery({ query: "(min-width: 1000px)" });
  const Mobile = useMediaQuery({ query: "(max-width: 999.9px)" });

  useEffect(() => {
    getStakedData(wallet);
  }, [wallet]);

  function getStakedData(wallet) {
    if (wallet?.length === 42) {
      console.log("getStakedData with wallet " + wallet);
      const controller = new AbortController();
      const signal = controller.signal;
      try {
        //fetching all NFTs from the DB
        fetch(
          process.env.NEXT_PUBLIC_WHOLEPATH_FETCH +
            "/api/getStakedData?wallet=" +
            wallet
        )
          .then((response) => response.json())
          .then((data) => {
            if (data.objectToReturn?.length > 0) {
              setStakedData([]);
              for (var key of Object.keys(data.objectToReturn)) {
                let element = data.objectToReturn[key];
                let image;
                let name = element.name;
                let totalDaysInStaking = element.totalDaysInStaking;
                let pointsCap = element.pointsCap;
                let accumulatedPoints = element.accumulatedPoints;
                if (name.search("Cat") > 1) {
                  image = "hellcats/" + element.image + ".webp";
                } else {
                  image = "hounds/" + element.image + ".webp";
                }

                setStakedData((prevState) => [
                  ...prevState,
                  {
                    image,
                    name,
                    totalDaysInStaking,
                    pointsCap,
                    accumulatedPoints,
                  },
                ]);
              }
              if (data.objectToReturn.length >= 1) {
                setIsWalletEmpty("false");
                setShowStaked(true);
              }
            } else {
              setIsWalletEmpty("true");
              setShowStaked(false);
            }
          });
      } catch (error) {
        console.log(error);
      }
      return () => controller.abort();
    } else {
      setIsWalletEmpty("true");
      setShowStaked(false);
    }
  }

  return (
    <div>
      {isWalletEmpty === "true" && (
        <div className={styles.emptyWallet}>
          <h2>This wallet does not have any nfts staked!</h2>
          <h5>
            The staking system is reserved exclusively for members of HellCats
            &amp; HellHounds. You can find your Cats &amp; Hounds on{" "}
            <b>OnePlanet</b>
          </h5>

          <div>
            <a
              href="https://www.oneplanetnft.io/collections/items/0x09421f533497331e1075fdca2a16e9ce3f52312b"
              rel="noreferrer"
              target="_blank"
            >
              BUY HELLCATS
            </a>
            <a
              href="https://www.oneplanetnft.io/collections/items/0x895a23ebb9dae1abd34eaae2e11db3ee6233071a"
              rel="noreferrer"
              target="_blank"
            >
              BUY HELLHOUNDS
            </a>
          </div>
        </div>
      )}
      {isWalletEmpty === "false" && (
        <>
          {Desktop && (
            <CSSTransitionGroup
              transitionName="animation"
              transitionEnterTimeout={300}
              transitionLeaveTimeout={300}
            >
              {showUnstakedModal && (
                <UnstakeAll
                  title={"unstake_all"}
                  setShowUnstakedModal={setShowUnstakedModal}
                />
              )}
            </CSSTransitionGroup>
          )}
          {Mobile && (
            <>
              {showUnstakedModal && (
                <UnstakeAll
                  title={"unstake_all"}
                  setShowUnstakedModal={setShowUnstakedModal}
                />
              )}
            </>
          )}

          {Desktop && (
            <div className={styles.stakeAllDesktopContainer}>
              <p>
                {stakedData.length}{" "}
                {stakedData.length > 1 ? <>Items</> : <>Item</>}
              </p>
              <button
                className="red_button"
                onClick={() => {
                  setShowUnstakedModal(true);
                }}
              >
                UNSTAKE ALL
              </button>
            </div>
          )}
          {Mobile && (
            <div className={styles.stakeAllMobile}>
              <button
                className="red_button"
                onClick={() => {
                  setShowUnstakedModal(true);
                }}
              >
                UNSTAKE ALL
              </button>
            </div>
          )}
          <div className="statsboxContainer statsboxContainerScrollable">
            {showStaked &&
              stakedData.map((element, index) => {
                return (
                  <StakedItem
                    getStakedData={getStakedData}
                    key={index}
                    img={element.image}
                    title={element.name}
                    totalDaysInStaking={element.totalDaysInStaking}
                    pointsCap={element.pointsCap}
                    accumulatedPoints={element.accumulatedPoints}
                  />
                );
              })}
          </div>
        </>
      )}
    </div>
  );
}
