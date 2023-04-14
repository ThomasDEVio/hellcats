import HomeSection from "@/sections/home";
import WalletDisconnectedMessage from "@/sections/home/WalletDisconnectedMessage";
import { Box, Stack, Typography } from "@mui/material"
import { Container } from "@mui/system";
import Page from "../components/Page";
import MainLayout from "../layouts/main";
import { SelectedNftProvider } from "@/contexts/SelectedNftContext";
import { TwitterApi } from "twitter-api-v2";
import { useEffect, useState, useContext } from "react";
import { WalletContext } from "../components/walletContext";
import LoginToTwitterSection from "@/sections/home/SectionLoginToTwitter"
import PostTweetSection from "@/sections/home/SectionPostTweet"
import SelectNftSection from "@/sections/home/SectionSelectNft"
//make a serverside function
export async function getServerSideProps() {


  const CLIENT_ID = "YlRJZ2l3eklYeEVjNFlPa2tETjY6MTpjaQ";
  const CLIENT_SECRET = "Tr3v0u8UbufnH3HWaSGtQ0LK5Dl-6I7tyMHm0lc-2I4T1na5O5";
  // console.log(context)
  const client = new TwitterApi({
    clientId: CLIENT_ID,
    clientSecret: CLIENT_SECRET,
  });
  const CALLBACK_URL = "http://127.0.0.1:3001/";
  // Don't forget to specify 'offline.access' in scope list if you want to refresh your token later
  const { url, codeVerifier, state } = client.generateOAuth2AuthLink(
    CALLBACK_URL,
    { scope: ["tweet.write"] }
  );
  console.log(url)
  // Redirect your user to {url}, store {state} and {codeVerifier} into a DB/Redis/memory after user redirection

  
  return { props: {url,codeVerifier,state} };
}

export default function Home(props:any) {
  const [walletAddr, setWalletAddr] = useState(false);
  const WalletFromContext = useContext(WalletContext);
  const wallet = WalletFromContext.account;
  const {url,codeVerifier,state} = props

  useEffect(() => {
    if (wallet) {
      setWalletAddr(true);
    }
    if(wallet=="disconnected"){
      setWalletAddr(false)
    }
  }, [wallet]);

  return (
    <SelectedNftProvider>
      <Page title="Home">
        <MainLayout>
          <Container sx={{ mt: 3, mb: 10 }} maxWidth="xl">
            <Stack
              direction={{ xs: "column", md: "row" }}
              spacing={{ xs: 6, md: 5, lg: "7%" }}
            >
              <Box textAlign={{ xs: "center", md: "start" }}>
                <Typography variant="h3">Welcome bot</Typography>

                <Box sx={{ ml: { xs: 0, md: 1 } }}>
                  {!walletAddr && (
                    <Typography variant="h4" sx={{ mt: 1 }}>
                      Spread the word and get reward
                    </Typography>
                  )}

                  <Typography variant="body2" sx={{ mt: 1, maxWidth: 610 }}>
                    On this page you can connect your wallet + your Twitter
                    account and share with your followers easily by posting to
                    your Twitter account which will publish the HC/HH you
                    purchased
                  </Typography>
                </Box>

                {walletAddr && (
                  <Box sx={{ mt: 6, pl: { xs: 0, md: 3 } }}>
                    <LoginToTwitterSection />
                    <SelectNftSection />
                  </Box>
                )}
              </Box>

              {walletAddr && <PostTweetSection />}
            </Stack>

            {!walletAddr && <WalletDisconnectedMessage />}
          </Container>
        </MainLayout>
      </Page>
    </SelectedNftProvider>
  )
}
