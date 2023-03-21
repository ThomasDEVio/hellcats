## Hellcats Website

Hellcats Website is built with NextJS, based on React.

-retest the for loop inside multipleRaffles (seems okay fingers crossed)

## to do 
- admin panel rework
-is there going to be a way we can upgrade peoples cats if the payment went through but the update didnt get pushed for some reason (add manual update button in admin panel and make sure to log those cases)

is there a better way to format this so the whole text box is visible for mobile?

- improve upgrade to 2.0, meaning send unconfirmed order right when user sends payment and wait the transaction on the server side.

#####USER TICKETS####
 - ticket 778 -
 Owh yeah since we are on this topic, I think the marketplace is good to have 2 sub sections, 1 ongoing raffle and 1 past raffle so that it won't be so clustered especially now that we have quite abit or raffles already
Once there's even more raffles, think it's good to further breakdown the sections into types of raffle (WL, products, merch, NFTs, coupons etc)
he also reported difficulties connectnig& purchasing with metamask, ask him to test after updates
    const dir = path.resolve("./public", dirRelativeToPublicFolder);

# future concerns

- admin panel to add products, raffle, merch, auction, etc   allow start time to be in the future and hide them from marketplace until the time comes--
-add only from admin panel to all users NFTs OR to a random one!
--custom stake all message based if any nft were actually modified, maybe they were already staked, or they were not eligible for staking, let the user know why they were not staked, same for unstake all
--more helpful error messages to end user to allow them to debug on their own, 'perhaps clear cache','disconnect from mm' etc.
- make sure users are on polygon network
--disable body scrolling when modals open
-allow viewing past raffles without connecting wallet
-I feel if possible, we should have a discord bot which posts the raffle winners


- react query 
- walletconnect v2 
- stop refreshing page after stake all, is causes a lot of problems, and is not needed, just refresh the data
--transfer nfts from system wallet

-usdc raffles
-if we can get Thomas to somehow implement or eleiton a TMT distributor for engaging in the chat that’d boost discord chat tenfold, maybe at the end of the current dev list

///


check for cookie with signature before sending buy raffle request, if not present or not matching current address request another!

add all raffles
implement the burned rework for rebels
modify the cron job for rebels to work with burned and use imports from lib
control rebels ads from admin panel
add support for the socials inside the NFT field and adminpanel support
metadata for each nft/hide if not in database


check all logs for hellcats/rebels and try and fix errors

is there a better way to format this so the whole text box is visible for mobile?