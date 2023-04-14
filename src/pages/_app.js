import "../styles/globals.css";
import "../styles/fonts.css";
import Head from "next/head";
import dynamic from "next/dynamic";
import React, { useState, useEffect } from "react";
import Script from "next/script";
import { Provider } from "react-redux";
import { store } from "../redux/store";
import { WalletContextProvider } from "../components/walletContext";
import ThemeProvider from "../theme";
// import { EthereumClient, modalConnectors, walletConnectProvider } from "@web3modal/ethereum";
// import { configureChains, createClient, WagmiConfig } from "wagmi";
// import { polygon } from "wagmi/chains";
import { useRouter } from "next/router";
const Menu = dynamic(() => import("@/layouts/main/MainHeader"), { ssr: false });

// export const projectId = process.env.NEXT_PUBLIC_PROJECT_ID;
// // 2. Configure wagmi client
// const chains = [polygon];
// const { provider } = configureChains(chains, [walletConnectProvider({ projectId })]);
// export const wagmiClient = createClient({
//   autoConnect: true,
//   connectors: modalConnectors({ appName: "web3Modal", chains }),
//   provider,
// });
// // 3. Configure modal ethereum client
// export const ethereumClient = new EthereumClient(wagmiClient, chains);

function MyApp({ Component, pageProps }) {
  const router = useRouter();
  return (
    <>
      <Head>
        <title>HellCats</title>
        <meta name="description" content="HellCats official website #RAISEHELL" />

        <link rel="apple-touch-icon" sizes="76x76" href={process.env.NEXT_PUBLIC_PREFIX + "/apple-touch-icon.png?v=1"} />
        <link rel="icon" type="image/png" sizes="32x32" href={process.env.NEXT_PUBLIC_PREFIX + "/favicon-32x32.png?v=1"} />
        <link rel="icon" type="image/png" sizes="16x16" href={process.env.NEXT_PUBLIC_PREFIX + "/favicon-16x16.png?v=1"} />
        <link rel="manifest" href={process.env.NEXT_PUBLIC_PREFIX + "/site.webmanifest?v=1"} />
        <link rel="mask-icon" href={process.env.NEXT_PUBLIC_PREFIX + "/safari-pinned-tab.svg?v=1"} color="#5bbad5" />
        <link rel="shortcut icon" href={process.env.NEXT_PUBLIC_PREFIX + "/favicon.ico?v=1"} />
        <meta name="msapplication-TileColor" content="#b91d47" />
        <meta name="theme-color" content="#ffffff"></meta>
      </Head>

      <Script strategy="lazyOnload" src="https://plausible.thomasdev.io/js/plausible.js" />

      <Provider store={store}>
        {/* <WagmiConfig client={wagmiClient}> */}
        <WalletContextProvider>
          <ThemeProvider>
            <ClientOnly>{router.pathname === "/" ? <Menu home={true} /> : <Menu />}</ClientOnly>
            <div>
              <Component {...pageProps} />
            </div>
          </ThemeProvider>
        </WalletContextProvider>

        {/* </WagmiConfig> */}
      </Provider>
    </>
  );
}

export function ClientOnly({ children }) {
  const [hasMounted, setHasMounted] = useState(false);
  useEffect(() => {
    setHasMounted(true);
  }, []);
  if (!hasMounted) {
    return null;
  }
  return <>{children}</>;
}

export default MyApp;
