import { useContext, useState, useCallback, useEffect, useLayoutEffect } from "react";
import { WalletContext } from "./walletContext";
import { setCookie, getCookie, deleteCookie } from "cookies-next";
import styles from "../styles/items.module.css";
import Image from "next/legacy/image";
import closeImg from "../../public/images/close.svg";
import { Button } from "@mui/material";
import React from "react";
import { useWeb3Modal } from '@web3modal/react'


/* eslint-disable  */
async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
export default function WalletConnect() {
  const wallet = useContext(WalletContext);
  const [provider, setProvider] = useState();
  const [tempWallet, setTempWallet] = useState(undefined);
  const [showMobileSignModal, setShowMobileSignModal] = useState(false);
  const { open, close } = useWeb3Modal()

  useLayoutEffect(() => {
    if (!window.ethereum) {
      const walletFromCookie = getCookie("wallet");
      if (walletFromCookie !== undefined) {
        connectCTA();
      }
      return;
    }
  }, []);

  useEffect(() => {
    if (!window.ethereum) {
      // Nothing to do here... no ethereum provider found
      return;
    }
    const accountWasChanged = (accounts) => {
      let account = accounts[0]?.toLowerCase();
      if (account?.length > 40) {
        setTempWallet(account);
      } else {
        disconnectWalletCookies();
      }
    };

    const clearAccount = () => {
      disconnectWalletCookies();
    };
    window.ethereum.on("accountsChanged", accountWasChanged);
    window.ethereum.on("disconnect", clearAccount);
    return () => {
      // Return function of a non-async useEffect will clean up on component leaving screen, or from re-reneder to due dependency change
      window.ethereum.removeListener("accountsChanged", accountWasChanged);
      window.ethereum.removeListener("disconnect", clearAccount);
    };
  }, [provider, wallet]);

  useEffect(() => {
    if (tempWallet !== undefined) {
      signMessage({ provider, account: tempWallet });
    }
  }, [tempWallet, setShowMobileSignModal, provider]);

  function MobileSignModal() {
    return (
      <div className={styles.stakeModal}>
        <div className={styles.unstakeModal}>
          <button
            className={styles.stakeCloseBtn}
            onClick={() => {
              setShowMobileSignModal(false);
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
              setShowMobileSignModal(false);
            }}
          >
            CANCEL
          </button>
          <button
            className={styles.stakeButtons + " red_button"}
            onClick={() => {
              signMessage({ provider, account: tempWallet });
            }}
          >
            SIGN
          </button>
        </div>
      </div>
    );
  }
  const signMessage = useCallback(
    async ({ provider, account }) => {
      let sign, accountSavedInCookie;
      if (account) {
        console.log("Trying to connect user  " + account);
        accountSavedInCookie = getCookie(account);
      } else {
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
          params: [{ eth_accounts: {} }],
        });
        account = accounts[0]?.toLowerCase();
      }
      const msg = `0x${Buffer.from(process.env.NEXT_PUBLIC_SIGN_MESSAGE).toString("hex")}`;

      if (!accountSavedInCookie) {
        if (!showMobileSignModal) {
          setShowMobileSignModal(true);
          return;
        }
        if (provider) {
          try {
            sign = await provider.send("personal_sign", [msg, account]);
            if (sign) {
              setCookie(account, sign, { sameSite: "strict", secure: true });
              setShowMobileSignModal(false);
            }
          } catch (error) {
            console.log("Error signing message walletconnect");
            console.log(account);
            console.log(error);
            console.log(provider);
            return;
          }
        } else {
          try {
            sign = await window.ethereum.request({
              method: "personal_sign",
              params: [msg, account],
            });
            setCookie(account, sign, { sameSite: "strict", secure: true });
          } catch (err) {
            console.log(account);
            console.error(err);
            return;
          }
        }
      } else {
        console.log("Account already signed");
        sign = accountSavedInCookie;
      }

      if (sign == undefined) return;
      fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/verifyFromMessage?signedMessage=" + sign)
        .then((res) => res.json())
        .then(async (result) => {
          setShowMobileSignModal(false);
          if (result.verified === account) {
            wallet.setAccount(account);
          } else {
            console.log("Accounts do not match , deleting cookie & trying again " + account + " " + result.verified);
            deleteCookie(account);
            signMessage({ account });
          }
        });
    },
    [wallet, setShowMobileSignModal, showMobileSignModal]
  );

  function WalletButton(props) {
    const [text, setText] = useState(props.text);
    return wallet.account && wallet.account !== "disconnected" ? (
      <Button className="newConnectButton" variant="contained" onClick={disconnectCTA} sx={{ borderRadius: 30 }}>
        {text}
      </Button>
    ) : (
      <Button className="newConnectButton" variant="contained" onClick={connectCTA} sx={{ borderRadius: 30 }}>
        {text}
      </Button>
    );
  }
  async function connectCTA() {
    if (typeof window.ethereum !== "undefined") {
      metamaskConnect();
      console.log("Ethereum is defined!");
    } else {
      open()
      console.log("Ethereum is undefined!");
    }
  }
  async function disconnectCTA() {
    disconnectWalletCookies();
  }

  function disconnectWalletCookies() {
    setCookie(wallet.account, "", { sameSite: "strict", secure: true });
    wallet.setAccount("disconnected");
  }
  async function walletconnect() {
    
    //  Create WalletConnect Provider
    // const WalletConnectProvider = (await import("@walletconnect/ethereum-provider")).default;
    // const provider = new WalletConnectProvider({
    //   rpc: {
    //     137: "https://matic-mainnet.chainstacklabs.com",
    //   },
    //   projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID,
    //   qrcodeModalOptions: {
    //     mobileLinks: ["metamask"],
    //   },
    // });
    // setProvider(provider);

    // //  Enable session (triggers QR Code modal)
    // await provider.enable();

    // provider.on("accountsChanged", (accounts) => {
    //   setTempWallet(accounts[0].toLowerCase());
    //   return;
    // });

    // provider.on("chainChanged", (chainId) => {
    //   console.log(chainId);
    //   return;
    // });

    // provider.on("disconnect", (code, reason) => {
    //   disconnectWalletCookies();
    //   console.log(code, reason);
    //   return;
    // });

    // const accounts = await provider.request({ method: "eth_accounts" });
    // setTempWallet(accounts[0].toLowerCase());
  }


  async function metamaskConnect() {
    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
      params: [{ eth_accounts: {} }],
    });

    if ((accounts[0]?.length < 42 || wallet.account === "disconnected") && !wallet.account < 42) {
      await window.ethereum.request({
        method: "wallet_requestPermissions",
        params: [{ eth_accounts: {} }],
      });
    }

    signMessage({ account: accounts[0].toLowerCase() });
  }

  function ConnectedWeb3Header() {
    let account = wallet.account;
    let walletBtnText = account.substring(0, 6) + "..." + account.substring(account.length - 4, account.length);
    if (wallet) {
      return (
        <>
          <WalletButton text={walletBtnText} />
        </>
      );
    }
  }

  return (
    <>
      {showMobileSignModal && <MobileSignModal />}
      {wallet.account && wallet.account !== "disconnected" ? <ConnectedWeb3Header /> : <WalletButton text="Connect your wallet" />}
    </>
  );
}
