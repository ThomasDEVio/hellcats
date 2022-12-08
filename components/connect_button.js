import WalletConnectProvider from "@walletconnect/web3-provider";
import { useContext, useState, useCallback, useEffect } from "react";
import { WalletContext } from "../components/walletContext";
import { setCookie, getCookie, deleteCookie } from "cookies-next";
// import styles from "../styles/signModal.module.css";
import styles from "../styles/items.module.css";
import Image from "next/image";
import closeImg from "../public/images/close.svg";

async function connectCTA(props) {
  if (typeof window.ethereum !== "undefined") {
    metamaskConnect(props);
    console.log("Ethereum is defined!");
  } else {
    walletconnect(props);
    console.log("Ethereum is undefined!");
  }
}
async function disconnectCTA(props) {
  const { setAccount } = props;
  console.log(props)
  setAccount("disconnected");
}
function ConnectedWeb3Header(props) {
  const wallet = props.wallet;
  let account = wallet.account;
  let walletBtnText = account.substring(0, 6) + "..." + account.substring(account.length - 4, account.length);
  if (wallet) {
    return (
      <>
        <WalletButton text={walletBtnText} account={account} setAccount={wallet.setAccount} />
      </>
    );
  }
}

function WalletButton(props) {
  const { account } = props;
  const [text, setText] = useState(props.text);
  return account && account !== "disconnected" ? (
    <a
      className="connectWallet"
      onClick={() => {
        disconnectCTA(props);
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
        connectCTA(props);
      }}
      target="_blank"
      rel="noreferrer"
    >
      {text}
    </a>
  );
}

function MobileSignModal(props) {
  const { setShowMobileSignModal, signMessage, provider, tempWallet } = props;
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
export default function WalletConnect() {
  const wallet = useContext(WalletContext);
  const [provider, setProvider] = useState();
  const [tempWallet, setTempWallet] = useState(undefined);
  const [showMobileSignModal, setShowMobileSignModal] = useState(false);
  let account = wallet.account;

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
        wallet.setAccount("disconnected");
      }
    };

    const clearAccount = () => {
      wallet.setAccount("disconnected");
    };
    window.ethereum.on("accountsChanged", accountWasChanged);
    window.ethereum.on("disconnect", clearAccount);
    return () => {
      // Return function of a non-async useEffect will clean up on component leaving screen, or from re-reneder to due dependency change
      window.ethereum.removeListener("accountsChanged", accountWasChanged);
      window.ethereum.removeListener("disconnect", clearAccount);
    };
  }, [signMessage, provider, wallet]);

  useEffect(() => {
    if (tempWallet !== undefined) {
      signMessage({ provider, account: tempWallet });
    }
  }, [tempWallet, setShowMobileSignModal, signMessage, provider]);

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
              setCookie(account, sign);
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
            setCookie(account, sign);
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
            // console.log('account verified')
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

  return (
    <>
      {showMobileSignModal && (
        <MobileSignModal provider={provider} tempWallet={tempWallet} signMessage={signMessage} setShowMobileSignModal={setShowMobileSignModal} />
      )}
      {wallet.account && wallet.account !== "disconnected" ? (
        <ConnectedWeb3Header wallet={wallet} />
      ) : (
        <>
          <WalletButton text="CONNECT YOUR WALLET" account={account} signMessage={signMessage} wallet={wallet} provider={provider} setAccount={wallet.setAccount} setProvider={setProvider} />
        </>
      )}
    </>
  );
}
async function walletconnect(props) {
  const { setProvider, setTempWallet, wallet } = props;
  //  Create WalletConnect Provider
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
    wallet.setAccount("disconnected");
    console.log(code, reason);
    return;
  });

  const accounts = await provider.request({ method: "eth_accounts" });
  setTempWallet(accounts[0].toLowerCase());
}

async function metamaskConnect(props) {
  const { signMessage,wallet } = props;
  const accounts = await window.ethereum.request({
    method: "eth_requestAccounts",
    params: [{ eth_accounts: {} }],
  });
  console.log(props)

  if ((accounts[0]?.length < 42 || wallet.account === "disconnected") && !wallet.account < 42) {
    await window.ethereum.request({
      method: "wallet_requestPermissions",
      params: [{ eth_accounts: {} }],
    });
  }

  signMessage({ account: accounts[0].toLowerCase() });
}
