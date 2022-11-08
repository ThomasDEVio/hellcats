import closeImg from "../public/images/close.svg";
import Image from "next/image";
import styles from "../styles/items.module.css";
import { WalletContext } from "../components/walletContext";
import { useContext } from "react";
import router from "next/router";

export function UnstakeAll(props){
    let WalletFromContext = useContext(WalletContext);
    let wallet = WalletFromContext.account;
    let title = props.title;
    const setShowUnstakedModal = props.setShowUnstakedModal;
    const getStakedData = props.getStakedData;
    const setStaked = props.setStaked;


    async function unstakeAll(){    
        await fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/unstakeNFTs", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                "wallet": wallet,
            }),
        })
        .then(response => response.json())
        .then(data => {
            console.log('Response:', data);
            if(data.search("Error") != -1){ 
                WalletFromContext.setAccount("disconnected");
                router.reload(window.location.pathname);
                return;
            }
            setInterval(() => {
              router.reload(window.location.pathname);
            },1000);
        });
      }
    async function unstakeLogic(){
        unstakeAll();
        setShowUnstakedModal(false); 
    }
    return (
        <div className={styles.stakeModal}>
            <div className={styles.unstakeModal}>
                <button className={styles.stakeCloseBtn} onClick={()=>{setShowUnstakedModal(false)}}>
                    <Image src={closeImg} width="24px" height="24px" alt="Close"/>
                </button>
                <h2><b>UNSTAKING ALL</b> NOTIFICATION</h2>
                <p>If you continue the unstaking process, you will lose all the loyalty points that all NFTs have accumulated for. As a result you will see the total number of points you have decreases for this&nbsp;reason.</p>
                <button className={styles.stakeButtons+" red_button"} onClick={()=>{setShowUnstakedModal(false)}}>CANCEL</button>
                <button className={styles.stakeButtons+" red_button"} onClick={()=>{unstakeLogic()}}>UNSTAKE</button>
            </div>
        </div>
    )
}

export default function UnstakeModal(props){
    let WalletFromContext = useContext(WalletContext);
    let wallet = WalletFromContext.account;
    let title = props.title;
    const setShowUnstakedModal = props.setShowUnstakedModal;
    const getStakedData = props.getStakedData;
    const setStaked = props.setStaked;


    async function unstake(title){
        try {
            await fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/unstakeNFTs", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    "wallet": wallet,
                    "nft": title,
                }),
            })
            .then(response => response.json())
            .then(data => {
                console.log('Response:', data);
                if(data.search("Error") != -1){
                    WalletFromContext.setAccount("disconnected");
                    router.reload(window.location.pathname);
                    return;
                }
                getStakedData ? getStakedData(wallet) : setStaked(false);
                
            });
        } catch (error) {
            alert("Error on unstake @ File support ticket on Discord please!");
            console.log(error);
        }
    }
    async function unstakeLogic(title){
        unstake(title);
        setShowUnstakedModal(false); 
    }
    return (
        <div className={styles.stakeModal}>
            <div className={styles.unstakeModal}>
                <button className={styles.stakeCloseBtn} onClick={()=>{setShowUnstakedModal(false)}}>
                    <Image src={closeImg} width="24px" height="24px" alt="Close"/>
                </button>
                <h2><b>UNSTAKING</b> NOTIFICATION</h2>
                <p>If you continue the unstaking process, you will lose all the loyalty points that the same NFT has accumulated for you up to that point. As a result you will see the total number of points you have decreases for this&nbsp;reason.</p>
                <button className={styles.stakeButtons+" red_button"} onClick={()=>{setShowUnstakedModal(false)}}>CANCEL</button>
                <button className={styles.stakeButtons+" red_button"} onClick={()=>{unstakeLogic(title)}}>UNSTAKE</button>
            </div>
        </div>
    )
}
