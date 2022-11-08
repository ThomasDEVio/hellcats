import WalletConnectProvider from "@walletconnect/web3-provider";
import { useContext, useState, useCallback, useEffect } from "react";
import { WalletContext } from "../components/walletContext";
import { setCookie, getCookie, deleteCookie } from "cookies-next";

export default function WalletConnect() {
  const wallet = useContext(WalletContext);

  useEffect(() => {
    if (!window.ethereum) {
      // Nothing to do here... no ethereum provider found
      return;
    }
    const accountWasChanged = (accounts) => {
      let account = accounts[0]?.toLowerCase();
      signMessage({ account, refresh: true });
    };

    const clearAccount = () => {
      setAccount("disconnected");
    };
    window.ethereum.on("accountsChanged", accountWasChanged);
    window.ethereum.on("disconnect", clearAccount);
    return () => {
      // Return function of a non-async useEffect will clean up on component leaving screen, or from re-reneder to due dependency change
      window.ethereum.removeListener("accountsChanged", accountWasChanged);
      window.ethereum.removeListener("disconnect", clearAccount);
    };
  }, [signMessage]);

  function sleep(ms) {
    return new Promise((resolve) => {
      setTimeout(resolve, ms);
    });
  }
  const signMessage = useCallback(
    async ({ provider, account, refresh }) => {
      console.log("Trying to connect user  " + account);
      const msg = `0x${Buffer.from(
        process.env.NEXT_PUBLIC_SIGN_MESSAGE
      ).toString("hex")}`;
      let accountSavedInCookie = getCookie(account);
      let sign;

      if (!accountSavedInCookie) {
        if (provider) {
          try {
            sign = await provider.send("personal_sign", [msg, account]);
            setCookie(account, sign);
          } catch (error) {
            console.log("Error signing message walletconnect");
            console.log(account);
            console.log(error);
            console.log(provider);
            return;
          }
        } else {
          await sleep(2000); //time for user to close metamask window
          try {
            sign = await window.ethereum.request({
              method: "personal_sign",
              params: [msg, account, "Example password"],
            });
            setCookie(account, sign);
          } catch (err) {
            console.log(account);
            console.error(err);
            return;
          }
        }
      } else {
        sign = accountSavedInCookie;
      }

      fetch(
        process.env.NEXT_PUBLIC_WHOLEPATH_FETCH +
          "/api/verifyFromMessage?signedMessage=" +
          sign
      )
        .then((res) => res.json())
        .then(async (result) => {
          if (result.verified === account) {
            // console.log('account verified')
            wallet.setAccount(account);
          } else {
            console.log(
              "Accounts do not match, deleting cookie & trying again " +
                account +
                " " +
                result.verified
            );
            deleteCookie(account);
            await sleep(500);
            signMessage({ account });
          }
        });
    },
    [wallet]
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
      console.log("MetaMask is installed!");
    } else {
      walletconnect();
      console.log("MetaMask is not installed!");
    }
  }
  async function disconnectCTA() {
    wallet.setAccount("disconnected");
    console.log("Wallet Disconnected " + wallet.account);
  }

  async function walletconnect() {
    //  Create WalletConnect Provider
    const provider = new WalletConnectProvider({
      rpc: {
        137: "https://matic-mainnet.chainstacklabs.com",
      },
      infuraId: "d8737054b1a0401282cb8624a060fc7f",
    });

    //  Enable session (triggers QR Code modal)
    await provider.enable();

    // Subscribe to accounts change
    provider.on("accountsChanged", async (accounts) => {
      console.log("Account changed");
      await sleep(1000);
      console.log("Account after changed");
      signMessage({ provider, account: accounts[0].toLowerCase() });
    });

    // Subscribe to chainId change
    provider.on("chainChanged", (chainId) => {
      console.log(chainId);
    });

    // Subscribe to session disconnection
    provider.on("disconnect", (code, reason) => {
      wallet.setAccount("disconnected");
      console.log(code, reason);
    });

    if (provider.connected) {
      const accounts = await provider.request({ method: "eth_accounts" });
      signMessage({ provider, account: accounts[0].toLowerCase() });
    }
  }
  async function metamaskConnect() {
    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
      params: [{ eth_accounts: {} }],
    });

    if (
      (accounts[0]?.length < 42 || wallet.account === "disconnected") &&
      !wallet.account < 42
    ) {
      await window.ethereum.request({
        method: "wallet_requestPermissions",
        params: [{ eth_accounts: {} }],
      });
    }

    signMessage({ account: accounts[0].toLowerCase() });
  }

  function ConnectedWeb3Header() {
    let account = wallet.account;
    let walletBtnText =
      account.substring(0, 6) +
      "..." +
      account.substring(account.length - 4, account.length);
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
      {wallet.account && wallet.account !== "disconnected" ? (
        <ConnectedWeb3Header />
      ) : (
        <WalletButton text="CONNECT YOUR WALLET" />
      )}
    </>
  );
}
