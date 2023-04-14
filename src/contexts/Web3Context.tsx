import { createContext, useState } from "react"
import React from "react"

type Web3ContextType = {
  walletAddr: string | undefined
  connectWallet: () => void
  disconnectWallet: () => void
}

const Web3Context = createContext<Web3ContextType>({
  walletAddr: undefined,
  connectWallet: () => {},
  disconnectWallet: () => {},
})

const Web3Provider = ({ children }: { children: React.ReactNode }) => {
  const [walletAddr, setWalletAddr] = useState<string | undefined>()

  const connectWallet = () => {
    setWalletAddr("0xsr4f5g6h7j8k9l0")
  }

  const disconnectWallet = () => {
    setWalletAddr("")
  }

  return (
    <Web3Context.Provider
      value={{ walletAddr, connectWallet, disconnectWallet }}
    >
      {children}
    </Web3Context.Provider>
  )
}

export { Web3Context, Web3Provider }
