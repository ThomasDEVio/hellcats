import { useState, useContext, useEffect } from "react";
import { WalletContext } from "./walletContext";
import { WalletItem } from "./WalletItem";
import styles from "../styles/tabs.module.css";
import { useMediaQuery } from "react-responsive";
import StakeModal from "./StakeModal";
import { CSSTransitionGroup } from "react-transition-group"; // ES6
import { useRouter } from "next/router";

export default function WalletTab() {
  const [showWallets, setShowWallets] = useState(false);
  const [fileNamesArray, setFileNamesArray] = useState([]);
  const [isWalletEmpty, setIsWalletEmpty] = useState();
  const [showStakedModal, setShowStakedModal] = useState(false);
  const router = useRouter();

  let WalletFromContext = useContext(WalletContext);
  let wallet = WalletFromContext.account;

  const Desktop = useMediaQuery({ query: "(min-width: 1000px)" });
  const Mobile = useMediaQuery({ query: "(max-width: 999.9px)" });

  useEffect(() => {
    if (wallet?.length === 42) {
      console.log("getWallet with wallet " + wallet);
      const controller = new AbortController();
      const signal = controller.signal;
      try {
        //fetching all NFTs from the DB
        fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/getNFTsFromDatabase?wallet=" + wallet)
          .then((response) => response.json())
          .then((data) => {
            setFileNamesArray([]);
            if (data?.hellcats?.length > 0 || data?.hellhounds?.length > 0) {
              // &&
              let hellcats = data.hellcats;
              let hellhounds = data.hellhounds;

              for (var key of Object.keys(hellcats)) {
                let element = hellcats[key];
                let name = element.name;
                let id = element.nft_metadata_number;
                let staked = element.staked;
                let image = process.env.NEXT_PUBLIC_PREFIX + "/images/hellcats/" + id + ".webp";
                setFileNamesArray((prevState) => [...prevState, { image, name, staked }]);
              }

              for (var key of Object.keys(hellhounds)) {
                let element = hellhounds[key];
                let name = element.name;
                let staked = element.staked;
                let image_name = element.nft_metadata_number + ".webp";
                let image = process.env.NEXT_PUBLIC_PREFIX + "/images/hounds/" + image_name;
                setFileNamesArray((prevState) => [...prevState, { image, name, staked }]);
              }

              setShowWallets(true);
            } else {
              // console.log('empty wallet')
              setShowWallets("false");
              setIsWalletEmpty("true");
            }
          });
      } catch (error) {
        console.log(error);
      }
      return () => controller.abort();
    } else {
      //if wallet is not connected
      setFileNamesArray([]);
      setShowWallets("false");
      setIsWalletEmpty("true");
    }
  }, [wallet]);

  useEffect(() => {
    if (fileNamesArray.length > 0) {
      setIsWalletEmpty("false");
    }
  }, [fileNamesArray]);

  async function stakeAll() {
    try {
      await fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/stakeNFTs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          wallet: wallet,
        }),
      })
        .then((response) => response.json())
        .then((data) => {
          console.log("Response:", data);
          if (data.search("Error") != -1) {
            WalletFromContext.setAccount("disconnected");
            router.reload(window.location.pathname);
            return;
          }
          setShowStakedModal(true);
          setInterval(() => {
            router.reload(window.location.pathname);
          }, 1000);
        });
    } catch (error) {
      alert("Error staking all @ File support ticket on Discord please!");
      console.log(error);
    }
  }

  function EmptyWallet() {
    return (
      <div className={styles.emptyWallet}>
        <h2>This wallet does not hold any nfts!</h2>
        <h5>
          The staking system is reserved exclusively for members of HellCats &amp; HellHounds. You can find your Cats
          &amp; Hounds on <b>OnePlanet</b>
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
    );
  }
  return (
    <div>
      {isWalletEmpty === "true" && <EmptyWallet />}
      {isWalletEmpty === "false" && (
        <>
          {Desktop && (
            <CSSTransitionGroup transitionName="animation" transitionEnterTimeout={300} transitionLeaveTimeout={300}>
              {showStakedModal && <StakeModal title={"stake_all"} setShowStakedModal={setShowStakedModal} />}
            </CSSTransitionGroup>
          )}
          {Mobile && (
            <>{showStakedModal && <StakeModal title={"stake_all"} setShowStakedModal={setShowStakedModal} />}</>
          )}

          {Desktop && (
            <div className={styles.stakeAllDesktopContainer}>
              <p>
                {fileNamesArray.length} {fileNamesArray.length > 1 ? <>Items</> : <>Item</>}
              </p>
              <button
                className="red_button"
                onClick={() => {
                  stakeAll();
                }}
              >
                STAKE ALL
              </button>
            </div>
          )}
          {Mobile && (
            <div className={styles.stakeAllMobile}>
              <button
                className="red_button"
                onClick={() => {
                  stakeAll();
                }}
              >
                STAKE ALL
              </button>
            </div>
          )}
          <div className="statsboxContainer statsboxContainerScrollable">
            {showWallets &&
              fileNamesArray.map((element, index) => {
                return <WalletItem img={element.image} title={element.name} staked={element.staked} key={index} />;
              })}
          </div>
        </>
      )}
    </div>
  );
}
