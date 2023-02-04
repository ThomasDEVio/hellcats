## Hellcats Website

Hellcats Website is built with NextJS, based on React.

## to do 
-'spent points' i think can be reworked into something better, named 'Burned points', these would include all spent points + those 'burned' by listing, transferring, unstaking basically (per wallet, recreate users table) recalculate based on purchase/marketplace records
- admin panel rework


#####USER TICKETS####
 - ticket 778 -
 Owh yeah since we are on this topic, I think the marketplace is good to have 2 sub sections, 1 ongoing raffle and 1 past raffle so that it won't be so clustered especially now that we have quite abit or raffles already
Once there's even more raffles, think it's good to further breakdown the sections into types of raffle (WL, products, merch, NFTs, coupons etc)
he also reported difficulties connectnig& purchasing with metamask, ask him to test after updates

# future concerns

- admin panel to add products, raffle, merch, auction, etc   allow start time to be in the future and hide them from marketplace until the time comes--
-add only from admin panel to all users NFTs OR to a random one!
--custom stake all message based if any nft were actually modified, maybe they were already staked, or they were not eligible for staking, let the user know why they were not staked, same for unstake all
--more helpful error messages to end user to allow them to debug on their own, 'perhaps clear cache','disconnect from mm' etc.
- make sure users are on polygon network
--disable body scrolling when modals open
-allow viewing past raffles without connecting wallet


- react query 
- walletconnect v2 
- stop refreshing page after stake all, is causes a lot of problems, and is not needed, just refresh the data
--transfer nfts from system wallet


############

To do:
- multiple winners front-end/backend

- hellcats burned points
  practically rename spent with burned, register all deductions (listing, unstaking, transferring) as burned points for wallet (not for nft) we can delete that row on the NFT

- hellcats special points distribution
  when admin distributes to wallet, divide all points & distribute to NFTs owned by wallet as bound points, perhaps add bulletpoint in frontend to explain different points

- hellcats admin page, add raffles, upload images, view stats, convert marketplace to folder served by nginx not nextjs

- rebels tracking transfers, try to query each time a user logs in & update the database/their front-end, also query all for each NFT every day or so
- rebels smart contract querying
- rebels auth sign message

- hellcats upgrade, add column in db with 'status' unrevealed,upgraded, OG, when upgrade, move metadata from live folder, to 'old OG data' folder, from the new 466 from kitty, get the corresponding metadata file, move to live, same for images & mark NFT upgraded at the end after payment

- hellcats reveal, similar to upgrade
- hellcats regeneration based on metadata, get all 2034 OG cats, recreate identical ones with the new art images, recreate metadata with the new names, use the excel file/spreadsheet


 