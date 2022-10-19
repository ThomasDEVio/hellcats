import prisma from '../../components/prisma'


export default async function handle(req,res){
    if(req.method === "GET"){
        try {
            let wallet = req.query.wallet.toLowerCase();
            
            if(wallet.length == 42){
                var startTime = performance.now()
                let data = await getPersonalDataForWallet(wallet);
                var endTime = performance.now()
                console.log(`ServerSideProps for getPersonalStats took ${endTime - startTime} milliseconds ${req.query.wallet}`)
          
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

    function hasNumber(myString) {
        return /\d/.test(myString);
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
            if(total_hellcats[key].name.includes("cat #1041")){
                TMTEarnedDaily += 6;
            }else if(total_hellcats[key].name.includes("cat #1124")){
                TMTEarnedDaily += 6;
            }else if(total_hellcats[key].name.includes("cat #1719")){
                TMTEarnedDaily += 6;
            }else if(total_hellcats[key].name.includes("cat #49")){
                TMTEarnedDaily += 6;
            }else if(total_hellcats[key].name.includes("cat #417")){
                TMTEarnedDaily += 6;
            }else if(total_hellcats[key].name.includes("cat #590")){
                TMTEarnedDaily += 6;
            }else if(total_hellcats[key].name.includes("cat #1312")){
                TMTEarnedDaily += 6;
            }else if(total_hellcats[key].name.includes("cat #1312")){
                TMTEarnedDaily += 6;
            }else if(total_hellcats[key].name.includes("cat #1425")){
                TMTEarnedDaily += 6;
            }else if(total_hellcats[key].name.includes("cat #1634")){
                TMTEarnedDaily += 6;
            }else if(total_hellcats[key].name.includes("cat #1704")){
                TMTEarnedDaily += 6;
            }else if(total_hellcats[key].name.includes("cat #1889")){
                TMTEarnedDaily += 6;
            }else if(total_hellcats[key].name.includes("cat #1634")){
                TMTEarnedDaily += 6;
            }else if(total_hellcats[key].name.includes("cat #2415")){
                TMTEarnedDaily += 6;
            }
        });
        Object.keys(total_hellhounds).forEach((key) => {

            if(hasNumber(total_hellhounds[key].name) === false){
                console.log(total_hellhounds[key].name)
                TMTEarnedDaily += 3;
            }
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



