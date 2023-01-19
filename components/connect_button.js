import { useContext, useState, useCallback, useEffect, useLayoutEffect } from "react";
import { WalletContext } from "./walletContext";
import { setCookie, getCookie, deleteCookie } from "cookies-next";
import styles from "../styles/items.module.css";
import Image from "next/legacy/image";
import closeImg from "../public/images/close.svg";
// import { Web3Button, Web3Modal, Web3NetworkSwitch } from "@web3modal/react";
// import { ethereumClient, projectId } from "../pages/_app";

// import { useSignMessage } from 'wagmi'

/* eslint-disable  */
async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
export default function WalletConnect() {
  const wallet = useContext(WalletContext);
  const [provider, setProvider] = useState();
  const [tempWallet, setTempWallet] = useState(undefined);
  const [showMobileSignModal, setShowMobileSignModal] = useState(false);
  // const { data, error, isLoading, signMessage } = useSignMessage({
  //   onSuccess(data, variables) {
  //     // Verify signature when sign message succeeds
  //     const address = verifyMessage(variables.message, data)
  //     recoveredAddress.current = address
  //   },
  // })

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
              setCookie(account, sign, {sameSite: "strict", secure: true});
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
            setCookie(account, sign, {sameSite: "strict", secure: true});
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
      <a
        className="connectWallet"
        onClick={() => {
          disconnectCTA();
        }}
        target="_blank"
        onMouseEnter={() => setText("Disconnect")}
        onMouseLeave={() => setText(props.text)}
        rel="noreferrer"
      >
        {text}
      </a>
    ) : (
      <a
        className="connectWallet"
        onClick={() => {
          connectCTA();
        }}
        target="_blank"
        rel="noreferrer"
      >
        {text}
      </a>
    );
  }
  async function connectCTA() {
    if (typeof window.ethereum !== "undefined") {
      metamaskConnect();
      console.log("Ethereum is defined!");
    } else {
      walletconnect();
      console.log("Ethereum is undefined!");
    }
  }
  async function disconnectCTA() {
    disconnectWalletCookies();
  }

  function disconnectWalletCookies() {
    setCookie(wallet.account, "", {sameSite: "strict", secure: true});
    wallet.setAccount("disconnected");
  }
  async function walletconnect() {
    //  Create WalletConnect Provider
    const WalletConnectProvider = (await import("@walletconnect/web3-provider")).default;
    const provider = new WalletConnectProvider({
      rpc: {
        137: "https://matic-mainnet.chainstacklabs.com",
      },
      infuraId: "d8737054b1a0401282cb8624a060fc7f",
      qrcodeModalOptions: {
        mobileLinks: ["metamask"],
      },
    });
    setProvider(provider);

    //  Enable session (triggers QR Code modal)
    await provider.enable();

    provider.on("accountsChanged", (accounts) => {
      setTempWallet(accounts[0].toLowerCase());
      return;
    });

    provider.on("chainChanged", (chainId) => {
      console.log(chainId);
      return;
    });

    provider.on("disconnect", (code, reason) => {
      disconnectWalletCookies();
      console.log(code, reason);
      return;
    });

    const accounts = await provider.request({ method: "eth_accounts" });
    setTempWallet(accounts[0].toLowerCase());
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
      {/* <form
      onSubmit={(event) => {
        event.preventDefault()
        const formData = new FormData(event.target)
        const message = formData.get('message')
        signMessage({ message })
      }}
    >
      <label htmlFor="message">Enter a message to sign</label>
      <textarea
        id="message"
        name="message"
        placeholder="The quick brown fox…"
      />
      <button disabled={isLoading}>
        {isLoading ? 'Check Wallet' : 'Sign Message'}
      </button>
 
      {data && (
        <div>
          <div>Recovered Address: {recoveredAddress.current}</div>
          <div>Signature: {data}</div>
        </div>
      )}
 
      {error && <div>{error.message}</div>}
    </form> */}
      {showMobileSignModal && <MobileSignModal />}
      {wallet.account && wallet.account !== "disconnected" ? (
        <ConnectedWeb3Header />
      ) : (
        <>
          <WalletButton text="CONNECT YOUR WALLET" />
          {/* <Web3Button icon="show" label="Connect Wallet" balance="show" /> */}
          {/* Use custom button */}
          {/* <CustomButton /> */}
          {/* <Web3NetworkSwitch /> */}
        </>
      )}
      {/* <Web3Modal projectId={projectId} ethereumClient={ethereumClient} /> */}
    </>
  );
}
