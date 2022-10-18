import prisma from '../../components/prisma'


export default async function handle(req,res){
    if(req.method === "GET"){
    
        try {
            let wallet = req.query.wallet.toLowerCase();
            if(wallet.length == 42){
                let data = await getNFTsForWallet(wallet);
                if(data.hellcats.length == 0 && data.hellhounds.length == 0){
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


    async function getNFTsForWallet(wallet){
        const hellcats = await prisma.hellcats.findMany({
            where: { owner: wallet },
        })
        const hellhounds = await prisma.hellhounds.findMany({
            where: { owner: wallet },
        })
        return {hellcats, hellhounds};
    }
}



