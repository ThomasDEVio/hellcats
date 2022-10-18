import prisma from '../../components/prisma'


export default async function handle(req,res){
    if(req.method === "GET"){
        res.status(201).send("GET")
    } else if(req.method === "POST"){
        try {

            let wallet = req.body.wallet.toLowerCase();
            let nfts = req.body.nft;

            if(wallet.length == 42){
                let data = await stakeNFTs(wallet,nfts);
                if(data?.length == 0){
                    return res.status(200).json('Empty')
                }else{
                    return res.status(200).json(data)
                }
            }else{
                return res.status(200).json('Error')
            }
    
        } catch (error) {
            console.log(error)
            return res.status(200).json('Error')
        }
    }

    function whichCollection(title){
        title = title.toLowerCase();
        if(title.includes("cat")){
            return "hellcats"
        }else if(title.includes("hound")){
            return "hellhounds"
        }
    }

    async function stakeIndividualNFT(which_collection,nft_metadata_number,wallet){
        let nft = await prisma[which_collection].findMany({
            where: { nft_metadata_number },
        })
        if(nft[0]?.staked == true){
            return "Already Staked"
        }else{
            let update = await prisma[which_collection].update({
                where: { nft_metadata_number },
                data: { owner: wallet, staked: true, date_staked: new Date() },
            })
            return "Staked"
        }
    }

    async function stakeNFTs(wallet,nfts){

       if(nfts === undefined){//must stake all users NFTs based on wallet
            try {
                let hellcats = await prisma.hellcats.findMany({
                    where: { owner: wallet, staked: false },
                })
                let hellhounds = await prisma.hellhounds.findMany({
                    where: { owner: wallet, staked: false },
                })
                let stakedData = [];
                Object.keys(hellcats).forEach((key) => {
                    let nft_metadata_number = hellcats[key].nft_metadata_number;
                    stakeIndividualNFT('hellcats',nft_metadata_number,wallet)
                });
                Object.keys(hellhounds).forEach((key) => {
                    let nft_metadata_number = hellhounds[key].nft_metadata_number;
                    stakeIndividualNFT('hellhounds',nft_metadata_number,wallet)
                });
                return ['Stacked all users NFTs '+wallet]
            } catch (error) {
                console.log(error)
                return ['Error']
            }
            return stakedData;
       }else{//we have only one NFT
        let which_collection = whichCollection(nfts);
        let nft_metadata_number = nfts.split("#")[1];

        let stake_response = await stakeIndividualNFT(which_collection,nft_metadata_number,wallet)
        if(stake_response == "Staked"){
            return `Staked NFT nr. ${nft_metadata_number} from ${which_collection} collection` 
        }
        if(stake_response == "Already Staked"){
            return `NFT nr. ${nft_metadata_number} from ${which_collection} collection is already staked` 
        }
       }

    }
}



