import Image from "next/image";
import { ProductSlider } from "./productSlider";
import FullWidthNumberForm from "./fullWidthNumberForm.jsx";
import { useMediaQuery } from "react-responsive";
import BidHistory from "./bidHistory";
import CountdownTo from "../components/countdown.jsx";
import styles from "../styles/items.module.css";
import closeImg from "../public/images/close.svg";
import closeLeft_arrow from "../public/images/staking/closeLeft_arrow.png";

function RaffleWon(props) {
  const totalPlayers = props.totalPlayers;
  let winner_address = props.winner.toLowerCase();
  let winners_tickets_amount = totalPlayers?.[winner_address]?.amount;

  return (
    <div className={styles.raffleEnded + " " + styles.fullWidth}>
      <div>
        <h4>RAFFLE ENDED</h4>
        <h4>
          <span>CONGRATULATIONS TO</span> {winner_address}
          <span>
            WON RAFFLE WITH {winners_tickets_amount} {winners_tickets_amount == 1 ? "TICKET" : "TICKETS"}
          </span>
        </h4>
      </div>
    </div>
  );
}

export default function RaffleMarketplaceModal(props) {
  let item = props.props.item;
  const {
    setShowMarketplaceModal,
    setTicketAmount,
    totalPlayers,
    wallet,
    images_array,
    typeFrontFriendly,
    pricePerTicket,
    totalTicketsPurchased,
    totalPlayersCount,
  } = props;
  const Desktop = useMediaQuery({ query: "(min-width: 769px)" });
  const Mobile = useMediaQuery({ query: "(max-width: 768.9px)" });
  const my_tickets = totalPlayers?.[wallet]?.amount;

  function handleBuyTickets(event) {
    event.preventDefault();
    setTicketAmount(event.target.ticket_amount.value);
  }

  return (
    <div className={styles.MarketplaceModal}>
      {Mobile && (
        <>
          <div className={styles.MarketplaceModalMobileTopSection}>
            <button
              className={styles.stakeCloseBtn}
              onClick={() => {
                setShowMarketplaceModal(false);
              }}
            >
              <Image src={closeLeft_arrow} width="11px" height="17px" alt="Close" />
            </button>
            <h3>
              {typeFrontFriendly} - {item.title}
            </h3>
          </div>
          <div className={styles.MarketplaceModalMobileInfoSection}>
            {item.winner ? (
              <RaffleWon winner={item.winner} totalPlayers={totalPlayers} />
            ) : (
              <>
                <div>
                  <div>
                    <h4>Price</h4>
                    <b>{pricePerTicket}&nbsp;$TMT per ticket</b>
                  </div>
                </div>
                <div>
                  <div>
                    <h4>Time left</h4>
                    <b>
                      <CountdownTo finish_time={item.finish_time} />
                    </b>
                  </div>
                </div>
                <div>
                  <div>
                    <h4>Tickets purchased</h4>
                    <b>{totalTicketsPurchased}&nbsp;tickets</b>
                  </div>
                </div>
                {item.ticket_cap > 0 && (
                  <div>
                    <div>
                      <h4>Ticket Cap</h4>
                      <b>{item.ticket_cap}</b>
                    </div>
                  </div>
                )}
                <div>
                  <div>
                    <h4>Number of participants</h4>
                    <b>{totalPlayersCount}</b>
                  </div>
                </div>
              </>
            )}
            {totalPlayers?.[wallet]?.amount > 0 && (
              <div className={item.ticket_cap === 0 || item.winner ? styles.fullWidth : null}>
                <div>
                  <h4>Tickets I purchased</h4>
                  <b>{my_tickets}</b>
                </div>
              </div>
            )}
          </div>
        </>
      )}
      <div className={styles.MarketplaceModalLeft}>
        <ProductSlider images_array={images_array} />
      </div>
      <div className={styles.MarketplaceModalRight}>
        {Desktop && (
          <>
            <button
              className={styles.stakeCloseBtn}
              onClick={() => {
                setShowMarketplaceModal(false);
              }}
            >
              <Image src={closeImg} width="24px" height="24px" alt="Close" />
            </button>
            <div>
              <h3>
                {typeFrontFriendly} - {item.title}
              </h3>
            </div>
            <div className={styles.MarketplaceModalRightSectionContainer}>
              <div className={styles.MarketplaceModalRightSectionLeft}>
                {item.winner ? (
                  <RaffleWon winner={item.winner} totalPlayers={totalPlayers} />
                ) : (
                  <form className={styles.MarketplacePriceBid} onSubmit={handleBuyTickets}>
                    <div>
                      <h4>
                        Ticket price: <b>{pricePerTicket}&nbsp;$TMT per ticket</b>
                      </h4>
                    </div>
                    <div>
                      <h4>
                        Total tickets purchased: <b>{totalTicketsPurchased}&nbsp;tickets</b>
                      </h4>
                    </div>
                    {item.ticket_cap > 0 && (
                      <div>
                        <h4>
                          Ticket Cap: <b>{item.ticket_cap} tickets</b>
                        </h4>
                      </div>
                    )}
                    <div>
                      <h4>
                        Number of participants: <b>{totalPlayersCount}&nbsp;players</b>
                      </h4>
                    </div>
                    <div>
                      <h4>
                        Time left:{" "}
                        <b>
                          <CountdownTo finish_time={item.finish_time} />
                        </b>
                      </h4>
                    </div>
                    <FullWidthNumberForm ticket_cap={item.ticket_cap} autoFocus />

                    <button className="red_button">PURCHASE</button>
                  </form>
                )}
                <div className={styles.stakingModalDescription}>
                  <h5>Description</h5>
                  <p>{item.description}</p>
                </div>
              </div>

              <div className={styles.MarketplaceModalRightSectionRight}>
                <BidHistory totalPlayers={totalPlayers} wallet={wallet} />
              </div>
            </div>
          </>
        )}

        {Mobile && (
          <>
            <div className={styles.stakingModalDescription}>
              <h5>Description</h5>
              <p>{item.description}</p>
            </div>
            <BidHistory totalPlayers={totalPlayers} wallet={wallet} />

            {item.winner ? null : (
              <>
                <h5>Number of tickets</h5>
                <form className={styles.MarketplacePriceBid} onSubmit={handleBuyTickets}>
                  <FullWidthNumberForm ticket_cap={item.ticket_cap} />
                  <button className="red_button">PURCHASE</button>
                </form>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
