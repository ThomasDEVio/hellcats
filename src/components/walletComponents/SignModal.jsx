import styles from "@/styles/items.module.css";
import Image from "next/legacy/image";
import closeImg from "/public/images/close.svg";
import { useContext, useState, useCallback, useEffect } from "react";
import { useSignMessage } from "wagmi";
import { setCookie, getCookie } from "cookies-next";
import { WalletContext } from "@/components/walletContext";
import { useAccount } from "wagmi";

async function signedMessageHandler(signedMessage, setShowSignModal, tempAddress, signMessage, wallet) {
  if(process.env.NEXT_PUBLIC_BUILD_ENVIRONMENT === "development") console.log("sign message handler", signedMessage);
  //decode the message and make sure it is the same address

  //if same address set wallet
  //if not same address ask user to sign and delete cookie
  //if user signs set wallet
  //if user does not sign do nothing

  fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/verifyFromMessage?signedMessage=" + signedMessage)
    .then((res) => res.json())
    .then(async (result) => {
      setShowSignModal(false);
      if (result.verified === tempAddress) {
        wallet.setAccount(tempAddress);
        setCookie(tempAddress, signedMessage, { sameSite: "strict", secure: true });
      } else {
        console.log("Accounts do not match , deleting cookie & trying again " + tempAddress + " " + result.verified);
        // deleteCookie(tempAddress);
        // signMessage();
        setShowSignModal(true);
      }
      return;
    });
}

export default function SignModal() {
  const [showSignModal, setShowSignModal] = useState(false);

  const wallet = useContext(WalletContext);
  const { isConnected, address } = useAccount();
  const { data, isSuccess, signMessage } = useSignMessage({
    message: process.env.NEXT_PUBLIC_SIGN_MESSAGE,
  });

useEffect(() => {
  console.log("use effect sign modalmodalmodalmodalmodalmodalmodalmodalmodalmodalmodalmodal", isConnected, address, wallet.account);
}, [isConnected, address, wallet]);


  useEffect(() => {
    if (isSuccess) {
      console.log("is success", data);
      //make sure we only call it once
      if (data && data?.length > 0) {
        if (showSignModal) {
          signedMessageHandler(data, setShowSignModal, address?.toLowerCase(), signMessage, wallet);
        }
      }
    }
  }, [isSuccess, data, setShowSignModal, signMessage, wallet, address, showSignModal]);

  const walletUpdatesHandler = useCallback(
    async (address) => {
      //i need a function that will be called every time the wallet is changed
      //the function will check inside the cookies if the wallet is already signed
      //if it is signed it will set the wallet
      //if it is not signed it will ask the user to sign the message
      //if the user signs the message it will set the wallet
      //if the user does not sign the message it will not set the wallet

      const messageSignedFromCookie = getCookie(address.toLowerCase());
      if (messageSignedFromCookie) {
        if(process.env.NEXT_PUBLIC_BUILD_ENVIRONMENT === "development") console.log("Message signed from cookie", messageSignedFromCookie);
        signedMessageHandler(messageSignedFromCookie, setShowSignModal, address?.toLowerCase(), signMessage, wallet);
      } else {
        console.log("Message not signed from cookie");
        //should ask user to sign
        setShowSignModal(true);
      }
    },
    [signMessage, wallet]
  );

  useEffect(() => {
    if (isConnected) {
      if(process.env.NEXT_PUBLIC_BUILD_ENVIRONMENT === "development") console.log("is connected", address?.toLowerCase());
      if (address?.toLowerCase() === wallet.account) {
        return;
      } else {
        if(process.env.NEXT_PUBLIC_BUILD_ENVIRONMENT === "development") console.log("updating wallet, the address is different", address?.toLowerCase(), wallet.account);
        walletUpdatesHandler(address?.toLowerCase());
      }
    } else {
      console.log("not connected");
      if (wallet.account !== "disconnected") {
        wallet.setAccount("disconnected");
      }
    }
  }, [isConnected, address, wallet, walletUpdatesHandler]);
  return (
    <>
      {showSignModal ? (
        <div className={styles.stakeModal}>
          <div className={styles.unstakeModal}>
            <button
              className={styles.stakeCloseBtn}
              onClick={() => {
                setShowSignModal(false);
              }}
            >
              <Image src={closeImg} width="24px" height="24px" alt="Close" />
            </button>
            <h2>Sign Message</h2>
            <p>
              Sign message to prove ownership &&nbsp;login!
              <br /> No gas fee cost.
            </p>

            <button
              className={styles.stakeButtons + " red_button"}
              onClick={() => {
                setShowSignModal(false);
              }}
            >
              CANCEL
            </button>
            <button
              className={styles.stakeButtons + " red_button"}
              onClick={() => {
                signMessage();
              }}
            >
              SIGN
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
