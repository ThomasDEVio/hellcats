import HomeSectionHeader from "@/components/HomeSectionHeader";
import Iconify from "@/components/Iconify";
import NftImage from "@/components/NftImage";
import { HEADER } from "@/config";
import useResponsive from "@/hooks/useResponsive";
import useSelectedNft from "@/hooks/useSelectedNft";
import useTwitterAccount from "@/hooks/useTwitterAccount";
import { NftData } from "@/types/nft";
import { Box, Button, Card, Grid, Typography } from "@mui/material";
import { useEffect, useState, useContext } from "react";
import { WalletContext } from "@/components/walletContext";

function SelectNftSection() {
  const { nft, selectNft } = useSelectedNft();
  const { account } = useTwitterAccount();
  const isDesktop = useResponsive("up", "md");
  const WalletFromContext = useContext(WalletContext);
  const wallet = WalletFromContext.account || "";
  const [nfts, setNfts] = useState<Array<any>>([]);

  useEffect(() => {
    if (wallet?.length === 42) {
      if (process.env.NEXT_PUBLIC_BUILD_ENVIRONMENT === "development") console.log("get nfts for welcomebot with wallet " + wallet);
      const controller = new AbortController();
      const signal = controller.signal;
      try {
        //fetching all NFTs from the DB
        fetch(`${process.env.NEXT_PUBLIC_WHOLEPATH_FETCH}/api/getNFTsFromDatabase?wallet=${wallet}`, { signal })
          .then((response) => response.json())
          .then((data) => {
            if (data?.nfts?.length > 0) {
              let nfts = data.nfts;
              let tempFileNamesArray = [];
              for (let key of Object.keys(nfts)) {
                let element = nfts[key];
                let name = element.name;
                let staked = element.staked;
                let status = element.nft_status;
                let token_id = element.token_id;
                let id = element.id;
                let image = `${process.env.NEXT_PUBLIC_PREFIX}/nft-assets/${element.collection}/images/${element.nft_metadata_number}.webp`;

                if (status === "not_revealed") {
                  image = `${process.env.NEXT_PUBLIC_PREFIX}/nft-assets/${element.collection}/images/unrevealed_troublemaker.webp`;
                }
                tempFileNamesArray.push({ id, image, name, staked, status, token_id });
              }
              setNfts(tempFileNamesArray);
              if (process.env.NEXT_PUBLIC_BUILD_ENVIRONMENT === "development") console.log("nfts", tempFileNamesArray);
            }
          });
      } catch (error) {
        console.log(error);
      }
      return () => controller.abort();
    } else {
      //if wallet is not connected
      setNfts([]);
    }
  }, [wallet]);

  const onNftClick = (idx: number) => {
    selectNft(nfts.find((nft) => nft.id == idx)!);
  };

  const onNextClick = () => {
    var element = document.getElementById("post-tweet-section");
    if (!element) return;
    var elementPosition = element.getBoundingClientRect().top;
    var offsetPosition = elementPosition + window.pageYOffset - (HEADER.MOBILE_HEIGHT + 10);

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  };

  return (
    <Box sx={{ mt: 6 }}>
    <HomeSectionHeader
      step={2}
      title="Select the NFT you want to publish from your wallet"
      isActive={!!account && !!nft}
    />

    <Card
      sx={{
        p: { xs: 1.5, lg: 3 },
        mt: 3,
      }}
    >
      <Grid
        container
        columns={{ xs: 2, md: 4 }}
        spacing={1.5}
        sx={{ maxHeight: 510, overflowY: "scroll" }}
      >
        {nfts.map((nftData) => (
          <Grid
            item
            xs={1}
            md={1}
            key={nftData.id}
            sx={{ cursor: "pointer" }}
            onClick={() => onNftClick(nftData.id)}
          >
            <NftItem nftData={nftData} selected={nft?.id == nftData.id} />
          </Grid>
        ))}
      </Grid>

      {!isDesktop && (
        <Button
          onClick={onNextClick}
          disabled={!nft}
          variant="contained"
          fullWidth
          sx={{ mt: 2, color: "white !important" }}
        >
          Next
        </Button>
      )}
    </Card>
  </Box>
  );
}

const NftItem = ({ nftData, selected }: { nftData: NftData; selected?: boolean }) => {
  return (
    <Card
      sx={(theme) => ({
        p: { xs: 0.8, lg: 1.2 },
        backgroundColor: "background.paper",
        boxShadow: (theme as any).customShadows.card,
        border: "2px solid",
        borderColor: "transparent",
        ...(selected && {
          borderColor: theme.palette.primary.main,
        }),
      })}
    >
      <Typography
        variant="body2"
        sx={(theme) => ({
          fontFamily: theme.typography.h1.fontFamily,
          fontSize: { xs: 10, md: 11 },
          maxWidth: { xs: "100%", md: 110, lg: "100%" },
          textAlign: "start",
          mb: 1,
        })}
      >
        {`Hellcat #${nftData.id}`}
      </Typography>

      {selected && <Iconify sx={{ position: "absolute", right: 6, top: 6 }} icon="mdi:check-circle" color="primary.main" width={18} height={18} />}

      <NftImage nftData={nftData} />
    </Card>
  );
};

export default SelectNftSection;
