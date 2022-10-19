var cron = require('node-cron');
const Moralis = require('moralis').default
const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

function sleep(ms) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}
function hasNumber(myString) {
    return /\d/.test(myString);
  }

async function addPointsToUsers(){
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
        // unique cats 1041, 1124, 1719, 49, 417, 590, 1312, 1425, 1634, 1704, 1889, 2415
        // for each nft add 3 points to users balance & tmt earned, if user not existing, add to DB
        for(let j = 0; j < all_staked_cats.length; j++){
            let pointsToAdd = 6;
            const nft = all_staked_cats[j];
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
                    console.log(`User ${user.owner} points updated!`)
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
                    console.log(`User ${user.owner} added to DB!`)
                }
            }
        }
    }

    // do same for hellhounds
    for(let i = 0; i < all_users_hellhounds.length; i++){
        await sleep(100)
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
                    console.log(`User ${user.owner} points updated!`)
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
                    console.log(`User ${user.owner} added to DB!`)
                }
            }
        }
    }
}

async function addPointsToNFTs(){
    const hellcats = await prisma.hellcats.findMany({where: {staked: true}})
    const hellhounds = await prisma.hellhounds.findMany({where: {staked: true}})
    for(let i = 0; i < hellcats.length; i++){
        await sleep(100)
        if(hellcats[i].points+6 <= 666){
            const updatedNFT = await prisma.hellcats.update({
                where: {
                    token_id: hellcats[i].token_id,
                },
                data: {
                    points: hellcats[i].points + 6,
                }
            })
            if(updatedNFT){
                console.log(`HellCat nr ${hellcats[i].token_id} points updated! from ${hellcats[i].points} to ${updatedNFT.points} owner: ${updatedNFT.owner}`)
            }
        }
    }
    for(let i = 0; i < hellhounds.length; i++){
        await sleep(100)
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
                console.log(`HellHound nr ${hellhounds[i].token_id} ${unique_1of1} points updated! from ${hellhounds[i].points} to ${hellhounds[i].points + points_to_add} OWNER: ${updatedNFT.owner}`)
            }
        }
    }
}



addPointsToNFTs()
addPointsToUsers();