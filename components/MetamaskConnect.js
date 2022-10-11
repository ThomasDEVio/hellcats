import { WalletContext } from './walletContext'
import {useContext} from "react";


export default async function useMetamaskConnect() {
    const wallet = useContext(WalletContext)

    const accounts = await ethereum.request({
        method: 'eth_requestAccounts'
    });
    wallet.setAccount(accounts[0]);
    console.log("setting account to: ... "+accounts[0]);
    return false;
}
