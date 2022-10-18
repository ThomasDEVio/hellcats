import prisma from '../../components/prisma'


export default async function handle(req,res){
    if(req.method === "GET"){
        res.status(201).send("GET")
    } else if(req.method === "POST"){
        try {

            let wallet = req.body.wallet.toLowerCase();
            let nft = req.body.nft;

            if(wallet.length == 42){
                let data = await unstakeIndividualNFT(wallet,nft);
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

    async function unstakeIndividualNFT(wallet,nfts){
        let which_collection = whichCollection(nfts);
        let nft_metadata_number = nfts.split("#")[1];

        let nft = await prisma[which_collection].findMany({
            where: { nft_metadata_number },
        })
        if(nft[0]?.staked == false){
            console.log('already unstaked')
            return "Already Unstaked"
        }else{
            let update = await prisma[which_collection].update({
                where: { nft_metadata_number },
                data: { owner: wallet, staked: false, date_staked: undefined, points: 0 },
            })
            return "Unstaked"
        }
    }

}



