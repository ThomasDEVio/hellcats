import React, { useEffect, useState } from "react";
import { setCookie, getCookie, deleteCookie } from "cookies-next";
import { useAccount } from "wagmi";

export const WalletContext = React.createContext({
  account: undefined,
  setAccount: () => {},
});

export const WalletContextProvider = (props) => {
  const setAccount = (account) => {
    setState({ ...state, account: account });
  };

  const initState = {
    account: undefined,
    setAccount: setAccount,
  };

  const [state, setState] = useState(initState);

  useEffect(() => {
    let account = state.account;
    let accountSavedInCookie = getCookie(account);
    let sign = accountSavedInCookie;

    if (sign == undefined) return;
    fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/verifyFromMessage?signedMessage=" + sign)
      .then((res) => res.json())
      .then(async (result) => {
        if (result.verified === account) {
          if (state.account !== account) {
            console.log('setting state to ' + account)
            setState({ ...state, account: account });
          }
        } else {
          console.log("Accounts do not match, deleting cookie & trying again " + account + " " + result.verified);
          deleteCookie(account);
          return;
        }
      });
  }, [state]);
  useEffect(() => {
    if (state.account) {
      console.log("New wallet connected: " + state.account);
      setCookie("wallet", state.account, { sameSite: "strict", secure: true });
    }
    if (state.account === "disconnected") {
      setCookie("wallet", "disconnected", { sameSite: "strict", secure: true });
    }
  }, [state]);

  return <WalletContext.Provider value={state}>{props.children}</WalletContext.Provider>;
};
