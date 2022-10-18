import { useEffect, useState } from 'react'
import { createContext } from 'react';

export const WalletContext = createContext({
  account: undefined,
  setAccount: () => {}
})

export const WalletContextProvider = (props) => {
  
    useEffect(() => {
        if(window.ethereum !== undefined && state !== "disconnected"){
          window.ethereum.on('accountsChanged', function (accounts) {
            setState({...state, account: accounts[0].toLowerCase()})
          })
            ethereum
            .request({ method: 'eth_accounts' })
            .then((accounts) => {
              setState({...state, account: accounts[0].toLowerCase()})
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
    setState({...state, account: account})
  }

  const initState = {
    account: undefined,
    setAccount: setAccount
  } 

  const [state, setState] = useState(initState)

    useEffect(() => {
      if (state.account) {
        console.log("Account set to: " + state.account)
      }
    }, [state]);

  return (
    <WalletContext.Provider value={state}>
      {props.children}
    </WalletContext.Provider>
  )
}