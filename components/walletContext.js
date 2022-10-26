import { useEffect, useState } from 'react'
import { createContext } from 'react';
import { setCookie, getCookie } from 'cookies-next';


let WalletFromCookie = getCookie('wallet');
let defaultWallet = WalletFromCookie || undefined;

export const WalletContext = createContext({
  account: defaultWallet,
  setAccount: () => {}
})

export const WalletContextProvider = ({ children, ...delegated }) => {
  
    useEffect(() => {
        if(window.ethereum !== undefined && state !== "disconnected" && WalletFromCookie !== "disconnected"){
          window.ethereum.on('accountsChanged', function (accounts) {
            let account = accounts[0].toLowerCase();
            setState({...state, account: account})
            setCookie('wallet', account);
          })
            ethereum
            .request({ method: 'eth_accounts' })
            .then((accounts) => {
              //0x7f4A90bd22C54e17AeFd83D995eb287A7e124938   bugged
              // 0x249c134b254b119b42af0dccd31001258ea43274 big
              // 0xe9acd5858774d9d7fec3b122ac786f5ca37abb0c unique cat HellCat #2415

              let account = accounts[0].toLowerCase();
              setState({...state, account: account})
            })
            .catch((error) => {
                console.error(
                `Error fetching accounts: ${error.message}.
                Code: ${error.code}. Data: ${error.data}`
                );
            });
        }
    }, [setState,state]);

  const setAccount = (account) => {
    if(account === "disconnected"){
      setCookie('wallet', "disconnected");
    }
    setState({...state, account: account})
  }

  const initState = {
    account: defaultWallet,
    setAccount: setAccount
  } 

  const [state, setState] = useState(initState)

    useEffect(() => {
      if (state.account) {
        console.log("Account set to: " + state.account)
        setCookie('wallet', state.account);
      }
    }, [state]);

  return (
    <WalletContext.Provider value={state}>
      <div {...delegated}>{children}</div>
    </WalletContext.Provider>
  )
}