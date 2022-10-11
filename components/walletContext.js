import React, { useEffect, useState } from 'react'

export const WalletContext = React.createContext({
  account: undefined,
  setAccount: () => {}
})

export const WalletContextProvider = (props) => {
  
    useEffect(() => {
        if(window.ethereum !== undefined){
          window.ethereum.on('accountsChanged', function (accounts) {
            setState({...state, account: accounts[0]})
          })
            ethereum
            .request({ method: 'eth_accounts' })
            .then((accounts) => {
              setState({...state, account: accounts[0]})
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
        console.log("this is the new account: " + state.account)
      }
    }, [state]);

  return (
    <WalletContext.Provider value={state}>
      {props.children}
    </WalletContext.Provider>
  )
}