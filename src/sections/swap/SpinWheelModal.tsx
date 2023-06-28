import NftImage from "@/components/NftImage";
import useResponsive from "@/hooks/useResponsive";
import useSelectedNft from "@/hooks/useSelectedNft";
import { NftData } from "@/types/nft";
import { Box, Button, DialogContent, Modal, Paper, Typography } from "@mui/material";
import { useEffect, useState, useContext } from "react";
import "swiper/css";
import { Swiper, SwiperSlide, useSwiperSlide } from "swiper/react";
import { Swiper as SwiperClass } from "swiper/types";
import TransferUSDC from "@/lib/transferUSDC";
import TransferNFT from "@/lib/transferNFT";
import { WalletContext } from "@/components/walletContext";

// FLOW //
// 1. User clicks on "Send NFT" button
// 2. We start a waiting spinner
// 3. User approves the transaction
// 4. We wait for the transaction to be confirmed
// 5. We start the spinning wheel
// 6. We wait for the server to receive the transaction
// 7. Server decides the prize and sends it back to the client
// 8. We stop the spinning wheel

//perhaps ask alex to make a function for slider to slide to the index received from API and announce the winner

const AUTO_SPIN_DURATION = 150;
const RANDOM_PICK_MIN = 4;

/* eslint-disable no-unused-vars  */
enum SpinWheelState {
  Idle,
  Picking,
  Picked,
}

type OnRandomPick = (pickedIndex: number) => void;
/*eslint-enable no-unused-vars */

function SpinWheelModal({ handleClose }: { handleClose: () => void }) {
  const { nft } = useSelectedNft();
  const [spinWheelState, setSpinWheelState] = useState(SpinWheelState.Idle);
  const [nftWon, setNftWon] = useState<NftData | null>(null);
  const [availableNfts, setAvailableNfts] = useState<NftData[]>([]);
  const wallet = useContext(WalletContext).account;

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_WHOLEPATH_FETCH}/api/swapShop/getSwapableNfts`)
      .then((response) => response.json())
      .then((data) => {
        setAvailableNfts(data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const isDesktop = useResponsive("up", "md");

  const onApproveClick = async () => {
    if (!nft) return;
    const usdcTransfer = (await TransferUSDC(30, process.env.NEXT_PUBLIC_SWAP_WALLET_PUBLIC_KEY)) as any;
    if (usdcTransfer.status == "mined") {
      console.log("usdcTransfer", usdcTransfer);
      const nftTransfer = await TransferNFT({
        tokenId: parseInt(nft.token_id),
        from: wallet,
        to: process.env.NEXT_PUBLIC_SWAP_WALLET_PUBLIC_KEY || "0x0d03D54F99518d22620c298f5688Db7bc48d45B0",
      });
      console.log("nftTransfer", nftTransfer);
      if (nftTransfer.status == "mined") {
        //ask the backend constatly which is the chosen NFT
        setSpinWheelState(SpinWheelState.Picking);
      } else console.log("nftTransfer", nftTransfer);
    }
  };

  const onRandomPicked: OnRandomPick = (pickedIndex: number) => {
    console.log("pickedIndex", pickedIndex);
    setTimeout(() => {
      setSpinWheelState(SpinWheelState.Picked);
      setNftWon(availableNfts[pickedIndex]);
    }, 1200);
  };

  return (
    <Modal
      open={true}
      onClose={spinWheelState == SpinWheelState.Idle ? handleClose : undefined}
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: isDesktop ? "center" : undefined,
        justifyContent: "space-between",
        py: 4,
        px: 2,
        overflowY: "auto",
      }}
    >
      <Box>
        <Paper
          sx={{
            maxWidth: 460,
            mx: "auto",
            textAlign: "center",
          }}
        >
          <DialogContent sx={{ px: 3, py: 2.5 }}>
            {spinWheelState == SpinWheelState.Idle && (
              <>
                <Typography variant="subtitle1" sx={{ mb: 2 }}>
                  You are about to send {nft?.name}
                </Typography>

                <NftImage nftData={nft!} />
              </>
            )}

            {spinWheelState == SpinWheelState.Picking && (
              <>
                <Typography variant="subtitle1" sx={{ mb: 2 }}>
                  Picking your prize...
                </Typography>

                <NftImage
                  nftData={{
                    id: 0,
                    name: "Mystery",
                    token_id: "0",
                    image: `${process.env.NEXT_PUBLIC_PREFIX}/images/mystery.png`,
                  }}
                />
              </>
            )}

            {spinWheelState == SpinWheelState.Picked && (
              <>
                <Typography variant="subtitle1" sx={{ mb: 2 }}>
                  You won {nftWon!.name}
                </Typography>

                <NftImage nftData={nftWon!} />
              </>
            )}

            {!isDesktop && (spinWheelState == SpinWheelState.Picking || spinWheelState == SpinWheelState.Picked) && (
              <PickerMobile onRandomPicked={onRandomPicked} availableNfts={availableNfts} />
            )}

            {(spinWheelState == SpinWheelState.Idle || spinWheelState == SpinWheelState.Picking) && (
              <Button
                onClick={onApproveClick}
                variant="contained"
                disabled={spinWheelState == SpinWheelState.Picking}
                fullWidth
                sx={{ mt: 2, borderRadius: 30 }}
              >
                Send NFT
              </Button>
            )}

            {spinWheelState == SpinWheelState.Picked && (
              <Button onClick={handleClose} variant="contained" fullWidth sx={{ mt: 2, borderRadius: 30 }}>
                Finish
              </Button>
            )}
          </DialogContent>
        </Paper>

        {isDesktop && (spinWheelState == SpinWheelState.Picking || spinWheelState == SpinWheelState.Picked) && (
          <PickerDesktop onRandomPicked={onRandomPicked} availableNfts={availableNfts} />
        )}
      </Box>
    </Modal>
  );
}

function PickerDesktop({ onRandomPicked, availableNfts }: { onRandomPicked: OnRandomPick; availableNfts: NftData[] }) {
  return (
    <Paper
      sx={{
        mt: 2,
        mx: "auto",
        width: "80vw",
        textAlign: "center",
      }}
    >
      <DialogContent>
        <SwiperWidget onRandomPicked={onRandomPicked} availableNfts={availableNfts} />
      </DialogContent>
    </Paper>
  );
}

function PickerMobile({ onRandomPicked, availableNfts }: { onRandomPicked: OnRandomPick; availableNfts: NftData[] }) {
  return (
    <Box sx={{ my: 2 }}>
      <SwiperWidget onRandomPicked={onRandomPicked} availableNfts={availableNfts} />
    </Box>
  );
}

function SwiperWidget({ onRandomPicked, availableNfts }: { onRandomPicked: OnRandomPick; availableNfts: NftData[] }) {
  const [swiper, setSwiper] = useState<SwiperClass | null>(null);

  useEffect(() => {
    if (swiper && !swiper.destroyed) {
      startWheelSpin(swiper, onRandomPicked);
    }
    // Important
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [swiper]);

  return (
    <Swiper
      onSwiper={(swiper) => setSwiper(swiper)}
      loop
      centeredSlides
      centeredSlidesBounds
      autoHeight
      allowTouchMove={false}
      breakpoints={{
        1280: {
          slidesPerView: 9,
          spaceBetween: 15,
        },
        900: {
          slidesPerView: 7,
          spaceBetween: 15,
        },
        600: {
          slidesPerView: 5,
          spaceBetween: 10,
        },
        0: {
          slidesPerView: 3,
          spaceBetween: 5,
        },
      }}
    >
      {availableNfts.map((nftData) => (
        <SwiperSlide key={nftData.id}>
          <NftSlide nftData={nftData} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

function NftSlide({ nftData }: { nftData: NftData }) {
  const { isActive } = useSwiperSlide();

  return (
    <>
      <Box
        sx={
          isActive
            ? (theme) => ({
                border: "2px solid",
                borderColor: theme.palette.primary.main,
                borderRadius: theme.shape.borderRadius + 1 + "px",
              })
            : null
        }
      >
        <NftImage nftData={nftData} />
      </Box>

      <Typography variant="body2" fontWeight={isActive ? 700 : 500} sx={{ mt: 1 }}>
        {nftData.name}
      </Typography>
    </>
  );
}

function startWheelSpin(swiper: SwiperClass, onRandomPicked: OnRandomPick) {
  let duration = AUTO_SPIN_DURATION;
  let ranTimes = 0;
  // const runForRandomTimes = 100;
  const runForRandomTimes = Math.floor(Math.random() * swiper.slides.length) + RANDOM_PICK_MIN;

  function start() {
    setTimeout(() => {
      swiper.slidePrev(duration);
      // logarithmic duration increase until runForRandomTimes
      duration = Math.floor((AUTO_SPIN_DURATION * Math.log(ranTimes + 1)) / Math.log(2));

      if (ranTimes < runForRandomTimes) {
        start();
      } else {
        onRandomPicked(swiper.realIndex);
      }
      ranTimes++;
    }, duration);
  }

  start();
}

export default SpinWheelModal;
