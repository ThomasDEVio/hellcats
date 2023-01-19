## Hellcats Website

Hellcats Website is built with NextJS, based on React.

## to do 
#urgent
--ANIMATIONS!
-merge tables into single one with NFTs collection column
-convert system to single table

- react query 
- cannot read properties of undefined 'r' 'findMany' '0' etc... find this error!!!!!!11 //probably undefined 

## future concerns
#add secure/sameSite to cookies
--make balance & balance from nft, the same thing, no more users balance, just NFTs
--negative NFT balance after transfering NFTs
--more helpful error messages to end user to allow them to debug on their own, 'perhaps clear cache','disconnect from mm' etc.

--transfer nfts from system wallet
-- what if databaseCron & moralis API both deduct points for a NFT transfer? fix this, perhaps create a table where this is tracked & we check if points have been deducted recently for that specific nft
- add 1.5M supply limit (can be delayed till total TMT is 1m or smth), then check if total $TMT is under 1.5m before distributing points, if it is, estimate if it will be under 1.5m after distributing points, if it is, distribute points, if not, dont distribute points
- make sure users are on polygon network
--disable body scrolling when modals open

- walletconnect v2 
- redistribute points to nfts/users balance depending on which has more points
- create & add to a table with daily info about distributing points to nfts/users balance
- more strongly link user balance & nft balance
- admin panel to add products, raffle, merch, auction, etc   allow start time to be in the future and hide them from marketplace until the time comes-- keep track of deducted points for transfers, listing for sale, etc
-- add points from admin panel to users NFT, try to delete user balances or link the more heavily to NFTs
<!-- const controller = new AbortController();
const signal = controller.signal;
const response = await fetch(`${process.env.NEXT_PUBLIC_PREFIX}/api/getLatestPurchases?wallet=${wallet}`, { signal }); -->


- after marketplace, keep dashboard data for all users in database, so they can see their stats without calculating on the fly
- stop refreshing page after stake all, is causes a lot of problems, and is not needed, just refresh the data







### when migrating from users balance to NFT total balance, make sure to adjust the points to the NFTs balance, not just delete the users balance, round to highest integer
## have a table in database with all the points that have been deducted from users, so we can check if they have been deducted recently, and not deduct them again
## have a column in nfts with how many points said NFT earns per day
## posibly unite all collection tables into one, and have a column in each NFT with the collection it belongs to
## have a column in nfts with NFTs cap











#####USER TICKETS####
 - ticket 778 -
 Owh yeah since we are on this topic, I think the marketplace is good to have 2 sub sections, 1 ongoing raffle and 1 past raffle so that it won't be so clustered especially now that we have quite abit or raffles already
Once there's even more raffles, think it's good to further breakdown the sections into types of raffle (WL, products, merch, NFTs, coupons etc)
he also reported difficulties connectnig& purchasing with metamask, ask him to test after updates

- ticket 773 -
signled discrepancies between user balance & nft balance, especially after deducting points for transfers, listing for sale, etc
negative balance issue too
update him after linking user & nft balances better