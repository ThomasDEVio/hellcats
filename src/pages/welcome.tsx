import WalletDisconnectedMessage from "@/sections/welcomeBot/WalletDisconnectedMessage";
import { Box, Stack, Typography } from "@mui/material";
import { Container } from "@mui/system";
import Page from "../components/Page";
import MainLayout from "../layouts/main";
import { SelectedNftProvider } from "@/contexts/SelectedNftContext";
import { TwitterApi } from "twitter-api-v2";
import { useEffect, useState, useContext } from "react";
import { WalletContext } from "../components/walletContext";
import LoginToTwitterSection from "@/sections/welcomeBot/SectionLoginToTwitter";
import PostTweetSection from "@/sections/welcomeBot/SectionPostTweet";
import SelectNftSection from "@/sections/welcomeBot/SectionSelectNft";
import { setCookie, getCookie } from "cookies-next";
import saveTwitterData from "@/lib/saveTwitterData";

const CLIENT_ID = process.env.TWITTER_CLIENT_ID || "";
const CLIENT_SECRET = process.env.TWITTER_CLIENT_SECRET || "";
const CALLBACK_URL = process.env.TWITTER_CALLBACK_URL || "";

export async function getServerSideProps(context: any) {
  const { query } = context;

  if (query.state && query.code) {
    let loginInfo = await twitterLogin(context);
    let accessToken = loginInfo?.accessToken || "";
    let error = loginInfo?.error || "";
    let userObject = loginInfo?.userObject || "";

    if (process.env.NEXT_PUBLIC_BUILD_ENVIRONMENT === "development") console.log("this is login info ", loginInfo);

    if (error === "") {
      setCookie("loginInfo", JSON.stringify(loginInfo), {
        secure: true,
        req: context.req,
        res: context.res,
        sameSite: "strict",
      });
    }
    const stringedError = JSON.stringify(error);
    return { props: { state: query.state, code: query.code, accessToken, error: stringedError, userObject } };
  } else {
    const client = new TwitterApi({
      clientId: CLIENT_ID,
      clientSecret: CLIENT_SECRET,
    });
    const { url, codeVerifier, state } = client.generateOAuth2AuthLink(CALLBACK_URL, {
      scope: ["tweet.read", "users.read", "tweet.write", "offline.access"],
    });

    return { props: { url, codeVerifier, state } };
  }
}

export default function Home(props: any) {
  const [walletAddr, setWalletAddr] = useState(false);
  const WalletFromContext = useContext(WalletContext);
  const wallet = WalletFromContext.account;
  const { url, error } = props;

  useEffect(() => {
    if (error) {
      let cleanLink = window.location.href.split("?")[0];
      window.location.href = cleanLink;
    }
  }, [error]);

  const base64encoded_props = Buffer.from(JSON.stringify(props)).toString("base64");
  setCookie("verificationCode", base64encoded_props, { secure: true, sameSite: "lax" });

  useEffect(() => {
    if (wallet) {
      setWalletAddr(true);
    }
    1;
    if (wallet == "disconnected") {
      setWalletAddr(false);
    }
  }, [wallet]);

  return (
    <SelectedNftProvider>
      <Page title="Welcome">
        <MainLayout>
          <Container sx={{ mt: 3, mb: 10 }} maxWidth="xl">
            <Stack direction={{ xs: "column", md: "row" }} spacing={{ xs: 6, md: 5, lg: "7%" }}>
              <Box textAlign={{ xs: "center", md: "start" }}>
                <Typography variant="h3">Welcome bot</Typography>
                <Box sx={{ ml: { xs: 0, md: 1 } }}>
                  {!walletAddr && (
                    <Typography variant="h4" sx={{ mt: 3 }}>
                      Spread the word and get reward
                    </Typography>
                  )}

                  <Typography variant="body2" sx={{ mt: 2, maxWidth: 610, mx: { xs: "auto", md: "0" } }}>
                    On this page you can connect your wallet + your Twitter account and share with your followers easily by posting to your Twitter
                    account which will publish the HC/HH you purchased
                  </Typography>
                </Box>

                {walletAddr && (
                  <Box sx={{ mt: 6, pl: { xs: 0, md: 3 } }}>
                    <LoginToTwitterSection url={url} />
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
  );
}

async function twitterLogin(context: any) {
  const { state, code } = context.query;
  let cookieProps = { codeVerifier: "", state: "" };
  const verificationCode = getCookie("verificationCode", context) || "not_set";
  const wallet = getCookie("wallet", context) || "not_set";

  console.log('this is wallet ',wallet)


  if (typeof verificationCode != "string") {
    return { error: "verificationCode not string", accessToken: "", refreshToken: "", expiresIn: "", userObject: "" };
  }
  try {
    cookieProps = JSON.parse(Buffer.from(verificationCode, "base64").toString("ascii"));
  } catch (error) {
    // console.log('error parsing ',error)
    console.log("cookieProps error ", cookieProps);
  }

  // Get the saved codeVerifier from session
  const { codeVerifier, state: sessionState } = cookieProps;

  if (!codeVerifier || !state || !sessionState || !code) {
    return { error: "You denied the app or your session expired!", accessToken: "", refreshToken: "", expiresIn: "", userObject: "" };
  }
  if (state !== sessionState) {
    return { error: "Stored tokens didnt match!", accessToken: "", refreshToken: "", expiresIn: "", userObject: "" };
  }

  const client = new TwitterApi({ clientId: CLIENT_ID, clientSecret: CLIENT_SECRET });
  return client
    .loginWithOAuth2({ code, codeVerifier, redirectUri: CALLBACK_URL })
    .then(async ({ client: loggedClient, accessToken, refreshToken, expiresIn }) => {
      // Store {accessToken} somewhere, it will be valid until {expiresIn} is hit.
      // If you want to refresh your token later, store {refreshToken} (it is present if 'offline.access' has been given as scope)
      const { data: userObject } = await loggedClient.v2.me({ "user.fields": "profile_image_url" });
      saveTwitterData({ accessToken, refreshToken, userObject, wallet });
      return { accessToken, refreshToken, expiresIn, error: "", userObject };
    })
    .catch((e) => {
      console.log("error ", e);
      return { error: e, accessToken: "", refreshToken: "", expiresIn: "", userObject: "" };
    });
}
