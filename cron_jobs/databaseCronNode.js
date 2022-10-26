var cron = require('node-cron');
const Moralis = require('moralis').default
const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()
const apiKey = 'Fz97igCTqsl7bGw9BLrwy53Kd2j8V5nn0l5mu0fPyg41peZIIMfqkdNyKNV5mM70'
const hellcats_address = '0x09421f533497331e1075fdca2a16e9ce3f52312b'
const hellhounds_address = '0x895a23ebb9dae1abd34eaae2e11db3ee6233071a'
const chain = "0x89";
let unique_cats = [1041, 1124, 1719, 49, 417, 590, 1312, 1425, 1634, 1704, 1889, 2415]
let nft_not_found_error_counter = 0;

function sleep(ms) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}
function hasNumber(myString) {
    return /\d/.test(myString);
  }

async function addPointsToUsers(){
    var startTime = performance.now()
    const all_users_hellcats = await prisma.$queryRaw`SELECT DISTINCT owner FROM hellcats WHERE staked="1";`
    const all_users_hellhounds = await prisma.$queryRaw`SELECT DISTINCT owner FROM hellhounds WHERE staked="1";`


    for(let i = 0; i < all_users_hellcats.length; i++){
        await sleep(100)
        const user = all_users_hellcats[i];
        //get all staked cats for user
        const all_staked_cats = await prisma.hellcats.findMany({
            where: {
                owner: user.owner,
                staked: true,
            }
        })
        // for each nft add 3 points to users balance & tmt earned, if user not existing, add to DB
        for(let j = 0; j < all_staked_cats.length; j++){
            let pointsToAdd = 6;
            const nft = all_staked_cats[j];

            if(unique_cats.includes(parseInt(nft.nft_metadata_number))){
                pointsToAdd = pointsToAdd * 2;
            }

            const user_points = await prisma.users.findUnique({
                where: {
                    wallet: user.owner,
                }
            })
            if(user_points){
                const newTMTearned = parseInt(user_points.total_tmt_earned) + pointsToAdd;
                const newBalance = parseInt(user_points.current_balance) + pointsToAdd;
                const updatedUser = await prisma.users.update({
                    where: {
                        wallet: user.owner,
                    },
                    data: {
                        current_balance: newBalance.toString(),
                        total_tmt_earned: newTMTearned.toString(),
                    }
                })
                if(updatedUser){
                    // console.log(`User ${user.owner} points updated!`)
                }
            }else{
                const newUser = await prisma.users.create({
                    data: {
                        wallet: user.owner,
                        total_tmt_earned: pointsToAdd.toString(),
                        total_tmt_spent: "0".toString(),
                        current_balance: pointsToAdd.toString(),
                    }
                })
                if(newUser){
                    // console.log(`User ${user.owner} added to DB!`)
                }
            }
        }
    }

    // do same for hellhounds
    for(let i = 0; i < all_users_hellhounds.length; i++){
        await sleep(10)
        const user = all_users_hellhounds[i];
        //get all staked cats for user
        const all_staked_hounds = await prisma.hellhounds.findMany({
            where: {
                owner: user.owner,
                staked: true,
            }
        })
        // for each nft add 3 points to users balance & tmt earned, if user not existing, add to DB
        for(let j = 0; j < all_staked_hounds.length; j++){
            const nft = all_staked_hounds[j];
            let points_cap = 333;
            let pointsToAdd = 3;
            let unique_1of1 = "";
            if(hasNumber(nft.name) === false){
                points_cap = points_cap * 2;
                pointsToAdd = pointsToAdd * 2;
                unique_1of1 = "unique_1of1";
            }
            const user_points = await prisma.users.findUnique({
                where: {
                    wallet: user.owner,
                }
            })
            if(user_points){
                const newTMTearned = parseInt(user_points.total_tmt_earned) + pointsToAdd;
                const newBalance = parseInt(user_points.current_balance) + pointsToAdd;
                const updatedUser = await prisma.users.update({
                    where: {
                        wallet: user.owner,
                    },
                    data: {
                        total_tmt_earned: newBalance.toString(),
                        current_balance: newTMTearned.toString(),
                    }
                })
                if(updatedUser){
                    // console.log(`User ${user.owner} points updated!`)
                }
            }else{
                const newUser = await prisma.users.create({
                    data: {
                        wallet: user.owner,
                        total_tmt_earned: pointsToAdd.toString(),
                        total_tmt_spent: "0".toString(),
                        current_balance: pointsToAdd.toString(),
                    }
                })
                if(newUser){
                    // console.log(`User ${user.owner} added to DB!`)
                }
            }
        }
    }
    var endTime = performance.now()
    console.log(`Adding points to users done! It took ${endTime - startTime} milliseconds`)

}

async function addPointsToNFTs(){
    var startTime = performance.now()
    const hellcats = await prisma.hellcats.findMany({where: {staked: true}})
    const hellhounds = await prisma.hellhounds.findMany({where: {staked: true}})

    for(let i = 0; i < hellcats.length; i++){
        await sleep(10)
        let points_cap = 666;
        let points_to_add = 6;
        let unique_1of1 = "";

        if(unique_cats.includes(parseInt(hellcats[i].name.match(/(\d+)/)[0]))){// check if part of unique_cats
            points_cap = points_cap * 2;
            points_to_add = points_to_add * 2;
            unique_1of1 = "unique_1of1";
        }
        if(hellcats[i].points+6 <= points_cap){
            const updatedNFT = await prisma.hellcats.update({
                where: {
                    token_id: hellcats[i].token_id,
                },
                data: {
                    points: hellcats[i].points + points_to_add,
                }
            })
            if(updatedNFT){
                // console.log(`HellCat nr ${hellcats[i].token_id} ${unique_1of1} points updated! from ${hellcats[i].points} to ${updatedNFT.points} owner: ${updatedNFT.owner}`)
            }
        }
    }
    for(let i = 0; i < hellhounds.length; i++){
        await sleep(10)
        let points_cap = 333;
        let points_to_add = 3;
        let unique_1of1 = "";
        if(hasNumber(hellhounds[i].name) === false){
            points_cap = points_cap * 2;
            points_to_add = points_to_add * 2;
            unique_1of1 = "unique_1of1";
        }
        if(hellhounds[i].points + points_to_add <= points_cap){
            const updatedNFT = await prisma.hellhounds.update({
                where: {
                    token_id: hellhounds[i].token_id,
                },
                data: {
                    points: hellhounds[i].points + points_to_add,
                }
            })
            if(updatedNFT){
                // console.log(`HellHound nr ${hellhounds[i].token_id} ${unique_1of1} points updated! from ${hellhounds[i].points} to ${hellhounds[i].points + points_to_add} OWNER: ${updatedNFT.owner}`)
            }
        }
    }


    var endTime = performance.now()
    console.log(`Adding points to NFTs done! It took ${endTime - startTime} milliseconds`)
}


const startHellsSmallRefresh = async () => {
    await Moralis.start({
        apiKey,
    })
    let hellcats_count = await prisma.hellcats.findMany();
    let hellhounds_count = await prisma.hellhounds.findMany();

    await getAllMetadataFromACollectionSequentially(hellcats_address, hellcats_count.length, 2500)
    await getAllMetadataFromACollectionSequentially(hellhounds_address, hellhounds_count.length, 5000)
    const timeNow = new Date();
    console.log('Adding new nfts to DB! '+timeNow.toString())
    return;
}
const startHellsRefresh = async () => {
    await Moralis.start({
        apiKey,
    })
    await getAllMetadataFromACollectionSequentially(hellcats_address, 1, 2500)
    await getAllMetadataFromACollectionSequentially(hellhounds_address, 1, 5000)
    const timeNow = new Date();
    console.log('All collections refreshed and updated to database done! '+timeNow.toString())
    return;
}
async function getAllMetadataFromACollectionSequentially(address, start, end) {
    let sleepTime = 200;
    console.log(`${address} start: ${start} end: ${end}`)

    for (let i = start; i <= end; i++) {
        try {
            let full_response = await getNftMetadata(address, i);
            let data_response = full_response.data;
            let parsed_Metadata = JSON.parse(data_response.metadata); 
            // console.log(`${data_response.name} token_id ${i} metadata received! Internal metadata name: ${parsed_Metadata.name}`)
            addToDatabase(address, data_response, parsed_Metadata)
        } catch (error) {
            await sleep(3000)
            if(error.message === "Cannot read properties of null (reading 'data')"){
                let which_collection;
                address === hellcats_address ? which_collection = 'Hellcats' : which_collection = 'Hellhounds';

                console.log(`${which_collection} ${i} not found trying to refresh metadata...`)
                await refreshMetadataForNFT(address, i, 'uri')
                if(nft_not_found_error_counter > 2){
                    console.log(`Too many errors, stop, no more new NFTs in ${which_collection} to add to database, try again later `)
                    nft_not_found_error_counter = 0;
                    return false;
                }
            }else if(error.message === "[C0006] Request failed, Too Many Requests(429): Rate limit exceeded."){
                console.log('Rate limit exceeded inside getAllMetadataFromACollectionSequentially, try again later')
                await sleep(sleepTime);
                console.log(sleepTime)
                sleepTime += 1000;
                i--;
            }else{
                if(error.message === "Cannot read properties of null (reading 'name')"){ //error on reading metadata, must refresh
                    await sleep(sleepTime);
                    await refreshMetadataForNFT(address, i, 'uri')
                    await sleep(sleepTime);
                    await refreshMetadataForNFT(address, i, 'metadata')
                    console.log(sleepTime)
                    sleepTime += 1000;
                    i--;
                }else{
                    console.log(error.message)
                }
            }
        }
    }
    
    return true;
   
}
async function refreshMetadataForNFT(address, tokenId, flag){
    let which_collection;
    address === hellcats_address ? which_collection = 'Hellcats' : which_collection = 'Hellhounds';
    await sleep(200)
    await Moralis.start({
        apiKey,
    })

    try {
        let response = await Moralis.EvmApi.nft.reSyncMetadata({
            address,
            chain,
            tokenId,
            flag,
            mode: "sync"
        });
        if(response.data.status){
            console.log(`${which_collection} token_id ${tokenId} refreshed!`)
            console.log(response.data)
            console.log(flag)
        }else{
            console.log(response.data)
        }
    } catch (error) {
        if(error.message === "[C0006] Request failed, Not Found(404): Unknown error (no error info returned from API)"){
            console.log(`${which_collection} token_id ${tokenId} not minted yet!`)
            nft_not_found_error_counter++;
        }else if(error.message === "[C0006] Request failed, Too Many Requests(429): Rate limit exceeded."){
            await sleep(3000)
            console.log('Rate limit exceeded inside refreshMetadataForNFT, try again later')
            refreshMetadataForNFT(address, tokenId, 'uri') //untested yet, if causes bugs return false from this function  and retry from line 45
        }else{
            console.log(error.message)
        }
    }
}
async function addToDatabase(address, data_response, parsed_Metadata){
    let which_collection;
    address === hellcats_address ? which_collection = 'hellcats' : which_collection = 'hellhounds';
    let nft_metadata_number = "0";
    if(which_collection === 'hellcats'){
        nft_metadata_number = parsed_Metadata.name.split("HellCat ")[1].replace("#","");
    }
    if(which_collection === 'hellhounds'){
        nft_metadata_number = parsed_Metadata.image.split("/images/")[1].replace(".png","");
    }
    try {
        const nft = await prisma[which_collection].create({
            data: {
                token_id: parseInt(data_response.token_id),
                name: parsed_Metadata.name,
                nft_metadata_number,
                latest_change: new Date().getTime().toString(),
                owner: data_response.owner_of.toLowerCase(),
                date_staked: "",
                staked: false,
                points: 0,
                image_link: parsed_Metadata.image,
            }
        })
        if(nft){
            console.log(`${which_collection} token_id ${data_response.token_id} added to database!`)
        }
    } catch (error) {
        if(error.code === "P2002"){
            updateNFTinDatabase(address, data_response, parsed_Metadata)
        }else{
            console.log('Could not add NFT to database'+` ${which_collection} token_id ${data_response.token_id}`)
            console.log(error);
        }
    }
}
async function updateNFTinDatabase(address, data_response, parsed_Metadata){
    let which_collection;
    address === hellcats_address ? which_collection = 'hellcats' : which_collection = 'hellhounds';

    try {
        const nft = await prisma[which_collection].findUnique({
            where: {
                token_id: parseInt(data_response.token_id),
            }
        })
        if(nft.owner.toLowerCase() !== data_response.owner_of.toLowerCase() || nft.name !== parsed_Metadata.name || nft.image_link !== parsed_Metadata.image){

            if(nft.owner.toLowerCase() !== data_response.owner_of.toLowerCase()){
                const updatedNFTownerResetPoints = await prisma[which_collection].update({
                    where: {
                        token_id: parseInt(data_response.token_id),
                    },
                    data: {
                        owner: data_response.owner_of.toLowerCase(),
                        latest_change: new Date().getTime().toString(),
                        name: parsed_Metadata.name,
                        image_link: parsed_Metadata.image,
                        staked: false,
                        points: 0,
                    }
                })
                if(updatedNFTownerResetPoints){
                    console.log(`${which_collection} token_id ${data_response.token_id} points reset, unstaked and owner updated! Old owner: ${nft.owner} New owner: ${data_response.owner_of}`)
                }
            }
            const updatedNFT = await prisma[which_collection].update({
                where: {
                    token_id: parseInt(data_response.token_id),
                },
                data: {
                    owner: data_response.owner_of.toLowerCase(),
                    latest_change: new Date().getTime().toString(),
                    name: parsed_Metadata.name,
                    image_link: parsed_Metadata.image,
                }
            })
            if(updatedNFT){
                if(nft.name !== parsed_Metadata.name){
                    console.log(`${which_collection} token_id ${data_response.token_id} name updated! Old name: ${nft.name} New name: ${parsed_Metadata.name}`)
                }
                if(nft.image_link !== parsed_Metadata.image){
                    console.log(`${which_collection} token_id ${data_response.token_id} image updated! Old image: ${nft.image_link} New image: ${parsed_Metadata.image}`)
                }
            }
        }
    } catch (error) {
        console.log('error on line 169')
        console.log('Could not update NFT in database'+` ${which_collection} token_id ${data_response.token_id}`)
        console.log(error)
    }

}
async function getNftMetadata(address, tokenId){
    await sleep(200)
    return await Moralis.EvmApi.nft.getNFTMetadata({
        address,
        chain,
        tokenId
    });
}

cron.schedule('0 0 * * *', () => {
    console.log('running a task every midnight');
    addPointsToNFTs()
    addPointsToUsers();
});

cron.schedule('50 */4 * * *', () => {
    console.log('running a task every four hours');
    startHellsRefresh();
});

cron.schedule('30 * * * *', () => {
    console.log('running a task every hour');
    startHellsSmallRefresh();
});


console.log('databaseCronNode.js has started!')