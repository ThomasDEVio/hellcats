import WalletConnectProvider from "@walletconnect/web3-provider";
import {useContext, useState} from "react";
import { WalletContext } from '../components/walletContext'

export default function WalletConnect() {
    const wallet = useContext(WalletContext)

    function WalletButton(props){
        const [text, setText] = useState(props.text);
        return ( 
            wallet.account && wallet.account !== "disconnected" ? 
            <a className="connectWallet" onClick={()=>{disconnectCTA()}} target="_blank" onMouseEnter={()=>setText('Disconnect')} onMouseLeave={()=>setText(props.text)}  rel="noreferrer">{text}</a> 
            : 
            <a className="connectWallet" onClick={()=>{connectCTA()}} target="_blank" rel="noreferrer">{text}</a>
            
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
    async function disconnectCTA() {
        wallet.setAccount("disconnected");
        console.log('Wallet Disconnected '+wallet.account);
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
            wallet.setAccount(accounts[0].toLowerCase())
        });

        // Subscribe to chainId change
        provider.on("chainChanged", (chainId) => {
            console.log(chainId);
        });

        // Subscribe to session disconnection
        provider.on("disconnect", (code, reason) => {
            wallet.setAccount("disconnected")
            console.log(code, reason);
        });

        if(provider.connected){
            const accounts = await provider.request({ method: "eth_accounts" });
            wallet.setAccount(accounts[0]?.toLowerCase())
        }
    }
    async function metamaskConnect() {
        const accounts = await ethereum.request({
            method: 'eth_requestAccounts'
        });
        wallet.setAccount(accounts[0]?.toLowerCase());
        console.log("Metamask setting account to: ... "+accounts[0]?.toLowerCase());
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
            {wallet.account && wallet.account !== "disconnected" ? <ConnectedWeb3Header/> : <WalletButton text="CONNECT YOUR WALLET" /> }
        </>
    )
}