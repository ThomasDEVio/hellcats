## Hellcats Website

Hellcats Website is built with NextJS, based on React.

## to do 
BEFORE LAUNCH RECHECK STOCKS & CHANGE DEV TO PROD IN .env
ios blue buttons


So to clarify, it wasn't working on metamask but inside a mobile native 
Inside metamask it worked once
Then stopped, if i reboot the app it works again for the first purchase
On native mobile, works everytime except signs my wallet out after a purchase

## future concerns
- stop signing users out
--transfer nfts from system wallet
--fix .json() error on marketplace for users with no nfts
-- what if databaseCron & moralis API both deduct points for a NFT transfer? fix this, perhaps create a table where this is tracked & we check if points have been deducted recently for that specific nft
- add 1.5M supply limit (can be delayed till total TMT is 1m or smth)

- redistribute points to nfts/users balance depending on which has more points
- create & add to a table with daily info about distributing points to nfts/users balance
- more strongly link user balance & nft balance
- admin panel to add products, raffle, merch, auction, etc   allow start time to be in the future and hide them from marketplace until the time comes-- keep track of deducted points for transfers, listing for sale, etc
-- add points from admin panel to users NFT, try to delete user balances or link the more heavily to NFTs
<!-- const controller = new AbortController();
const signal = controller.signal;
const response = await fetch(`${process.env.NEXT_PUBLIC_PREFIX}/api/getLatestPurchases?wallet=${wallet}`, { signal }); -->

- seo with javascript disabled

- after marketplace, keep dashboard data for all users in database, so they can see their stats without calculating on the fly
- stop refreshing page after stake all, is causes a lot of problems, and is not needed, just refresh the data