import React, { useEffect, useState } from "react";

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
    if (state.account) {
      console.log("this is the new account: " + state.account);
    }
  }, [state]);

  return <WalletContext.Provider value={state}>{props.children}</WalletContext.Provider>;
};
