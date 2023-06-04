import NftImage from "@/components/NftImage";
import useResponsive from "@/hooks/useResponsive";
import useSelectedNft from "@/hooks/useSelectedNft";
import { NftData, NftType } from "@/types/nft";
import { Box, Button, DialogContent, Modal, Paper, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import "swiper/css";
import { Swiper, SwiperSlide, useSwiperSlide } from "swiper/react";
import { Swiper as SwiperClass } from "swiper/types";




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

enum SpinWheelState {
  Idle,
  Picking,
  Picked,
}

type OnRandomPick = (pickedIndex: number) => void;

const NFTS_random: Array<NftData> = Array.from({ length: 15 }, (_, idx) => ({
  id: idx + 1000,
  type: NftType.HellCat,
  name: `HellCat ${idx + 1}`,
  token_id: "234",
  image: `${process.env.NEXT_PUBLIC_PREFIX}/images/nft-${idx % 2 == 0 ? 0 : 1}.png`,
}));

function SpinWheelModal({ handleClose }: { handleClose: () => void }) {
  const { nft } = useSelectedNft();
  const [spinWheelState, setSpinWheelState] = useState(SpinWheelState.Idle);
  const [nftWon, setNftWon] = useState<NftData | null>(null);

  const isDesktop = useResponsive("up", "md");

  const onApproveClick = () => {
    setSpinWheelState(SpinWheelState.Picking);
  };

  const onRandomPicked: OnRandomPick = (pickedIndex: number) => {
    console.log("pickedIndex", pickedIndex);
    setTimeout(() => {
      setSpinWheelState(SpinWheelState.Picked);
      setNftWon(NFTS_random[pickedIndex]);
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
                  You are about to send {nft?.name} pool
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
                    type: nft!.type,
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
                  You won {nftWon!.type == NftType.HellCat ? "HC" : "HH"} #{nftWon!.id}
                </Typography>

                <NftImage nftData={nftWon!} />
              </>
            )}

            {!isDesktop && (spinWheelState == SpinWheelState.Picking || spinWheelState == SpinWheelState.Picked) && (
              <PickerMobile onRandomPicked={onRandomPicked} />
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
          <PickerDesktop onRandomPicked={onRandomPicked} />
        )}
      </Box>
    </Modal>
  );
}

function PickerDesktop({ onRandomPicked }: { onRandomPicked: OnRandomPick }) {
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
        <SwiperWidget onRandomPicked={onRandomPicked} />
      </DialogContent>
    </Paper>
  );
}

function PickerMobile({ onRandomPicked }: { onRandomPicked: OnRandomPick }) {
  return (
    <Box sx={{ my: 2 }}>
      <SwiperWidget onRandomPicked={onRandomPicked} />
    </Box>
  );
}

function SwiperWidget({ onRandomPicked }: { onRandomPicked: OnRandomPick }) {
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
      {NFTS_random.map((nftData) => (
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
