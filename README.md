## Hellcats Website

Hellcats Website is built with NextJS, based on React.


## URGENT ##
- profile page with changing NFT version

## to do 
- admin panel add social links and external one like rebels
- add a paragraph in admin panel with tags like <b> <br/> to assist admins in formatting the text

- improve upgrade to 2.0, meaning send unconfirmed order right when user sends payment and wait the transaction on the server side.

- upon receiving an NFT from a user, we should check if the user has an unconfirmed order for that NFT
-- if they don't create one & keep checking if they paid $25
-- if they did, (and make sure the transaction is unique, as in they haven't paid just once and swap free afterwards), if everything is ok and they paid, PICK them a semi-random NFT based on their rarity, save in db as unconfirmed, send result to front-end

--periodically check the database for unconfirmed orders, and if their payment & NFT transaction are both confirmed AND have paid $25, send the chosen NFT to the user and mark the order as confirmed


--when receiving an unconfirmed payment, check if the user has an unconfirmed order, if they do, add the unconfirmed payment hash to the order, if they don't, create a new order and add the payment to it
--if user has more then one unconfirmed order, add the payment to the oldest one

--when receiving an unconfirmed nft transfer, check if the user has an unconfirmed order, if they do, add the unconfirmed nft transfer hash to the order, if they don't, create a new order and add the nft transfer to it
--if user has more then one unconfirmed order, add the nft transfer to the oldest one

--when receveiving a confirmed payment, check if the user has an unconfirmed order, if they do, confirm payment hash on the order, check if both payment and nft transfer are confirmed, if they are, send the chosen nft to the user and mark the order as confirmed, if they are not, do nothing
-----when sending NFT to user, create log in database



# future concerns


--custom stake all message based if any nft were actually modified, maybe they were already staked, or they were not eligible for staking, let the user know why they were not staked, same for unstake all
--more helpful error messages to end user to allow them to debug on their own, 'perhaps clear cache','disconnect from mm' etc.
- make sure users are on polygon network
--disable body scrolling when modals open
-allow viewing past raffles without connecting wallet
-I feel if possible, we should have a discord bot which posts the raffle winners
-Hey team, do you think it would be useful/nice for users to be able to view all NFTs from our collections and their balances/owners etc?
-Hey team had an idea regarding automation of verification for users that win raffles, how useful do you think this would be? 
Especially for users that need to give us addresses or anything really!
Discord bot integrations anything possible really!
this will be done with a profile, where someone can win the raffle for a different address than the one they are holding the nfts

- react query 
- walletconnect v2 
- stop refreshing page after stake all, is causes a lot of problems, and is not needed, just refresh the data
--transfer nfts from system wallet

-usdc raffles

///

