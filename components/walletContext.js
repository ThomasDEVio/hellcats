import { useEffect, useState, useCallback } from "react";
import { createContext } from "react";
import { setCookie, getCookie } from "cookies-next";

let WalletFromCookie = getCookie("wallet");
let defaultWallet = WalletFromCookie || undefined;

export const WalletContext = createContext({
  account: defaultWallet,
  setAccount: () => {},
});

export const WalletContextProvider = ({ children, ...delegated }) => {
  const setAccount = useCallback(
    (account) => {
      if (account === "disconnected") {
        setCookie("wallet", "disconnected");
      }
      setState({ ...state, account });
      // 0x249c134b254b119b42af0dccd31001258ea43274
    },
    [state]
  );

  const initState = {
    account: defaultWallet,
    setAccount: setAccount,
  };

  const [state, setState] = useState(initState);

  useEffect(() => {
    if (state.account) {
      console.log("Account set to: " + state.account);
      setCookie("wallet", state.account);
    }
  }, [state]);

  return (
    <WalletContext.Provider value={state}>
      <div {...delegated}>{children}</div>
    </WalletContext.Provider>
  );
};
