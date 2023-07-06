import { WalletContext } from "@/components/walletContext";
import { useContext } from "react";

import { Button } from "@mui/material";
import React from "react";
import { useWeb3Modal } from "@web3modal/react";
import { useAccount } from "wagmi";

export default function ConnectButton() {
  const { open } = useWeb3Modal();
  const wallet = useContext(WalletContext);
  const { account } = useAccount();

  const walletBtnText = wallet.account?.substring(0, 6) + "..." + wallet.account?.substring(wallet.account?.length - 4, wallet.account?.length);
  function requestOpen() {
    //check if the connected account is equal to the one saved in the context
    if (wallet.account === account) {
      open();
    } else {
      wallet.setAccount("disconnected");
      open();
    }
  }

  return wallet.account && wallet.account !== "disconnected" ? (
    <Button className="newConnectButton" variant="contained" onClick={requestOpen} sx={{ borderRadius: 30 }}>
      {walletBtnText}
    </Button>
  ) : (
    <Button className="newConnectButton" variant="contained" onClick={requestOpen} sx={{ borderRadius: 30 }}>
      {"Connect"}
    </Button>
  );
}
