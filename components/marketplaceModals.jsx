import styles from "../styles/items.module.css";

import AuctionModal from "./auctionModal";
import PhysicalModal from "./physicalModal";
import RaffleModal from "./raffleModal";

import AuctionMarketplaceModal from "./auctionMarketplaceModal";
import PhysicalMarketplaceModal from "./physicalMarketplaceModal";
import RaffleMarketplaceModal from "./raffleMarketplaceModal";

export default function MarketplaceModals(props) {
  const {
    setShowMarketplaceModal,
    setShowCheckoutModal,
    item,
    userTotalTMT,
    pricePerTicket,
    ticketAmount,
    setTicketAmount,
    userTotalTMTAfterPurchase,
    ShowCheckoutModal,
    totalPlayers,
    wallet,
    images_array,
    typeFrontFriendly,
    totalTicketsPurchased,
    totalPlayersCount,
    setUserInputBidAmount,
  } = props;

  function CheckoutModal(props) {
    if (props.props.item.type == "auction") {
      return <AuctionModal props={props.props} setShowCheckoutModal={setShowCheckoutModal} />;
    }
    if (props.props.item.type == "buy_now") {
      return <PhysicalModal props={props.props} />;
    }
    if (props.props.item.type == "raffle") {
      return (
        <RaffleModal
          props={props.props}
          item={item}
          userTotalTMT={userTotalTMT}
          pricePerTicket={pricePerTicket}
          ticketAmount={ticketAmount}
          userTotalTMTAfterPurchase={userTotalTMTAfterPurchase}
          setShowMarketplaceModal={setShowMarketplaceModal}
          setShowCheckoutModal={setShowCheckoutModal}
          setTicketAmount={setTicketAmount}
        />
      );
    }
  }
  function MarketplaceItemOnClick(props) {
    if (props.props.item.type == "auction") {
      return <AuctionMarketplaceModal props={props.props} setUserInputBidAmount={setUserInputBidAmount} />;
    }
    if (props.props.item.type == "buy_now") {
      return <PhysicalMarketplaceModal props={props.props} />;
    }
    if (props.props.item.type == "raffle") {
      return (
        <RaffleMarketplaceModal
          props={props.props}
          typeFrontFriendly={typeFrontFriendly}
          totalPlayers={totalPlayers}
          wallet={wallet}
          pricePerTicket={pricePerTicket}
          totalTicketsPurchased={totalTicketsPurchased}
          setTicketAmount={setTicketAmount}
          totalPlayersCount={totalPlayersCount}
          images_array={images_array}
          setShowMarketplaceModal={setShowMarketplaceModal}
        />
      );
    }
  }

  return (
    <>
      <div className={styles.stakeModal + " " + styles.marketplaceModal}>
        {ShowCheckoutModal ? (
          <CheckoutModal props={props.props} /> //poate animatie aci
        ) : (
          <MarketplaceItemOnClick props={props.props} />
        )}
      </div>
    </>
    /*eslint-enable */
  );
}
