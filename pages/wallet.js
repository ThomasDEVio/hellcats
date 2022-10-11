import { useContext, useEffect, useState } from "react";
import { WalletContext } from "../components/walletContext";

export default function FrontPage(){
    const [showWallets, setShowWallets] = useState(false);
    const [fileNamesArray, setFileNamesArray] = useState([]);
    let Wallet = useContext(WalletContext);
    let wallet = Wallet.account;

    useEffect(() => {
        fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH+'/api/get-nfts?wallet='+wallet)
        .then((response) => response.json())
        .then((data) => {
            if(Array.isArray(data)){
                data.forEach((element,index) => {
                    if(element.includes("HellHounds")){
                        let id = element.split("HellHounds ")[1];
                
                        let image = "/hellcats/images/hounds/"+id+".webp";
                        let name = "HELLHOUNDS "+id;
            
                        setFileNamesArray(prevState => [...prevState, {image,name,id}])
                    }
                    if (index === data.length - 1) {
                        setShowWallets(true);
                    }
                });
            }
        })
    }, [wallet])




    function ChildComponent(props){
        console.log(fileNamesArray)
        return (
            <div>
                <img src={props.image} alt={props.name}/>
            </div>
        )
    }

    return (
        <div id="nft">
            {showWallets && fileNamesArray.map((element,index)=>{
                return (
                    <ChildComponent image={element.image} name={element.name} key={index}/>
                )
            })}
            
            
        </div>
    )
}