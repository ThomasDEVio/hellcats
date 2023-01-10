import "../styles/globals.css";
import "../styles/fonts.css";
import Head from "next/head";
import Menu from "../components/menu.jsx";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Script from "next/script";
import { WalletContextProvider } from "../components/walletContext";
import { Provider } from "react-redux";
import { store } from "../redux/store";

import { EthereumClient, modalConnectors, walletConnectProvider } from "@web3modal/ethereum";
import { configureChains, createClient, WagmiConfig } from "wagmi";

import { polygon } from "wagmi/chains";

export const projectId = process.env.NEXT_PUBLIC_PROJECT_ID;

// 2. Configure wagmi client
const chains = [polygon];
const { provider } = configureChains(chains, [walletConnectProvider({ projectId })]);
export const wagmiClient = createClient({
  autoConnect: true,
  connectors: modalConnectors({ appName: "web3Modal", chains }),
  provider,
});

// 3. Configure modal ethereum client
export const ethereumClient = new EthereumClient(wagmiClient, chains);

export function ClientOnly({ children, ...delegated }) {
  const [hasMounted, setHasMounted] = useState(false);
  useEffect(() => {
    setHasMounted(true);
  }, []);
  if (!hasMounted) {
    return null;
  }
  return <div {...delegated}>{children}</div>;
}

function MyApp({ Component, pageProps }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  return (
    <Provider store={store}>
      <ClientOnly>
        <Head>
          <title>HellCats</title>
          <meta name="description" content="HellCats official website #RAISEHELL" />
          <link rel="icon" href={process.env.NEXT_PUBLIC_PREFIX + "/favicon.png"} />
        </Head>

        <Script strategy="lazyOnload" src="https://plausible.thomasdev.io/js/plausible.js" />

        <WalletContextProvider>
          {router.pathname === "/" ? <Menu home={true} /> : <Menu />}
          <Component {...pageProps} />
        </WalletContextProvider>

          {/* <WagmiConfig client={wagmiClient}>
            {router.pathname === "/" ? <Menu home={true} /> : <Menu />}
            <Component {...pageProps} />
          </WagmiConfig> */}

      </ClientOnly>
    </Provider>
  );
}

export default MyApp;
