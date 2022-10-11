import WalletConnectProvider from "@walletconnect/web3-provider";
import { WalletContext } from '../components/walletContext'
import {useContext} from "react";

export async function WalletConnect() {
    const wallet = useContext(WalletContext)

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
