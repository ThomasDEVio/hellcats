import Moralis  from 'moralis';
import { EvmChain } from '@moralisweb3/evm-utils';

export default async function handle(req,res){
    if(req.method === "GET"){
    
        try {
            let wallet = req.query.wallet;
            // console.log('this is wallet '+wallet)
            if(wallet.length == 42){
                let data = await getNFTsForWallet(wallet);
                let to_return = [];

                data.forEach(element =>{
                    if(element.name == "HellHounds"){
                        let stringToPush = element.name+" "+element.tokenUri.split("/metadata/")[1];
                        
                        displayFrontEnd(stringToPush.replace(".json",""));
                    }else if(element.name == "HellCats"){
                        displayFrontEnd(element.metadata.name)
                    }
                })
    
                function displayFrontEnd(data){
                    to_return.push(data)
                }
    
                return res.status(200).json(to_return)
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
        const address = wallet;
        const chain = "0x89";
        const tokenAddresses = ["0x895a23EBB9dAE1ABd34eAAE2e11DB3eE6233071A","0x09421f533497331e1075fdca2a16e9ce3f52312b"] //hellhounds
        const results = [];

        await Moralis.start({
            apiKey: 'Fz97igCTqsl7bGw9BLrwy53Kd2j8V5nn0l5mu0fPyg41peZIIMfqkdNyKNV5mM70',
            // ...and any other configuration
        });


        let response = await Moralis.EvmApi.nft.getWalletNFTs({
            address,
            chain,
            tokenAddresses
        });

        results.push(...response.result);
        let stop = false;

        while (response.hasNext() && !stop) {
            try {
                const nextResponse = await response.next();
                results.push(...nextResponse.result);
                response = nextResponse;
            } catch (err) {
                stop = true;
                console.log(err);
            }
        }

        return results;
    }
}



