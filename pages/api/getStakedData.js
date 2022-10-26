import prisma from '../../components/prisma'


export default async function handle(req,res){
    if(req.method === "GET"){
    
        try {
            let wallet = req.query.wallet.toLowerCase();
            if(wallet.length == 42){
                let data = await getStakedDataForWallet(wallet);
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
        
    } else if(req.method === "POST"){
        res.status(201).send("POST")
    }


    async function getStakedDataForWallet(wallet){
        let stakedData = [];
        let objectToReturn = [];
        const total_hellcats = await prisma.hellcats.findMany({
            where: { owner: wallet, staked: true },
        })
        const total_hellhounds = await prisma.hellhounds.findMany({
            where: { owner: wallet, staked: true },
        })

        Object.keys(total_hellcats).forEach((key) => {
            stakedData.push(total_hellcats[key])
        });
        Object.keys(total_hellhounds).forEach((key) => {
            stakedData.push(total_hellhounds[key])
        });

        let time_now = new Date();


        stakedData.forEach((item) => {
            let time_staked = new Date(item.date_staked);
            let Difference_In_Time = time_now.getTime() - time_staked.getTime();
            let Difference_In_Days = parseInt(Difference_In_Time / (1000 * 3600 * 24));
            let pointsCap;
            let name = item.name.toLowerCase()
            let unique_cats = [1041, 1124, 1719, 49, 417, 590, 1312, 1425, 1634, 1704, 1889, 2415]
           if(name.includes("hound")){
                pointsCap = '333'
            }else if(name.includes("cat")){
                let cat_number = name.match(/(\d+)/)[0];
                if(unique_cats.includes(parseInt(cat_number))){
                    pointsCap = '1332'
                }else{
                    pointsCap = '666'
                }
            }else{//unique hellhounds
                pointsCap = '666'
            }
            objectToReturn.push({
                name: item.name,
                totalDaysInStaking: Difference_In_Days,
                accumulatedPoints: item.points,
                image: item.nft_metadata_number,
                pointsCap 
            });
        })
        return {objectToReturn};
    }
}



