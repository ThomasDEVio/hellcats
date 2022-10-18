import prisma from '../../components/prisma'


export default async function handle(req,res){
    if(req.method === "GET"){
    
        try {
            let wallet = req.query.wallet.toLowerCase();
            
            if(wallet.length == 42){
                let data = await getPersonalDataForWallet(wallet);
                if(data?.length == 0){
                    return res.status(200).json('Empty')
                }else{
                    return res.status(200).json(data)
                }
            }else{
                return res.status(200).json('Wrong wallet length '+wallet)
            }
    
        } catch (error) {
            console.log(error)
            return res.status(200).json(error)
        }
        
    } else if(req.method === "POST"){
        res.status(201).send("POST")
    }


    async function getPersonalDataForWallet(wallet){
        let TMTEarnedDaily = 0;

        const total_hellcats = await prisma.hellcats.findMany({
            where: { owner: wallet, staked: true },
        })
        const total_hellhounds = await prisma.hellhounds.findMany({
            where: { owner: wallet, staked: true },
        })

        Object.keys(total_hellcats).forEach((key) => {
            TMTEarnedDaily += 6;
        });
        Object.keys(total_hellhounds).forEach((key) => {
            TMTEarnedDaily += 3;
        });

        const user = await prisma.users.findUnique({
            where: { wallet: wallet },
        })

        let userData = {
            wallet: wallet,
            totalTMTEarned:  user?.total_tmt_earned,
            TMTEarnedDaily:  TMTEarnedDaily,
            totalTMTSpent:   user?.total_tmt_spent,
            maxTMTAvailable: user?.current_balance,
        }

        return {userData};
    }
}



