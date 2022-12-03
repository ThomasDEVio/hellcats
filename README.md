## Hellcats Website

Hellcats Website is built with NextJS, based on React.

## to do

- brave mobile must refresh page or smth _\__
- add 1.5M supply limit (can be delayed till total TMT is 1m or smth)
automySQLBackup keep more backups
## MARKETPLACE
- PURCHASE TAB
- show total tickets cap if item has it, both in marketplace and in item modal
- add "sold out" to items that are sold out
- modularize common code for raffle/phyiscal/other
- buy with USDT (usdt for physical shipping can be after the virtual)
- shipping API
- admin panel to add products, raffle, physical, auction, etc
  --transfer nfts from system wallet

## future concerns
-- syncTransfers even when not confirmed yet to improve speed
-- keep track of deducted points for transfers, listing for sale, etc
<!-- const controller = new AbortController();
const signal = controller.signal;
const response = await fetch(`${process.env.NEXT_PUBLIC_PREFIX}/api/getLatestPurchases?wallet=${wallet}`, { signal }); -->

- seo with javascript disabled

- after marketplace, keep dashboard data for all users in database, so they can see their stats without calculating on the fly
- stop refreshing page after stake all, is causes a lot of problems, and is not needed, just refresh the data