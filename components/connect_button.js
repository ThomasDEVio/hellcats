import WalletConnectProvider from "@walletconnect/web3-provider";
import {useEffect, useState, useContext} from "react";
import Image from "next/image";
import { WalletContext } from '../components/walletContext'

export default function WalletConnect() {
    const wallet = useContext(WalletContext)

    function WalletButton(props){
        return ( 
            <a className="connectWallet" onClick={()=>{connectCTA()}} target="_blank" rel="noreferrer">{props.text}</a>
        )
    }
    async function connectCTA() {
        if (typeof window.ethereum !== 'undefined') {
            metamaskConnect()
            console.log('MetaMask is installed!');
        } else {
            walletconnect()
            console.log('MetaMask is not installed!');
        }

    }

    async function walletconnect() {
        //  Create WalletConnect Provider
        const provider = new WalletConnectProvider({
            infuraId: "d8737054b1a0401282cb8624a060fc7f",
        });

        //  Enable session (triggers QR Code modal)
        await provider.enable();

        // Subscribe to accounts change
        provider.on("accountsChanged", (accounts) => {
            wallet.setAccount(accounts[0])
        });

        // Subscribe to chainId change
        provider.on("chainChanged", (chainId) => {
            console.log(chainId);
        });

        // Subscribe to session disconnection
        provider.on("disconnect", (code, reason) => {
            console.log(code, reason);
        });

        if(provider.connected){
            const accounts = await provider.request({ method: "eth_accounts" });
            wallet.setAccount(accounts[0])
        }
    }
    async function metamaskConnect() {
        const accounts = await ethereum.request({
            method: 'eth_requestAccounts'
        });
        wallet.setAccount(accounts[0]);
        console.log("setting account to: ... "+accounts[0]);
    }


    function ConnectedWeb3Header(){
        let account = wallet.account;
        let walletBtnText = account.substring(0, 6) + "..." + account.substring(account.length - 4, account.length);
        if(wallet){
            return (
                <>
                    <WalletButton text={walletBtnText} />
                </>
            )
        }
    }
      
      
    return (
        <>
            {wallet.account ? <ConnectedWeb3Header/> : <WalletButton text="CONNECT YOUR WALLET" /> }
        </>
    )
}