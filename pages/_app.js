import "../styles/globals.css";
import "../styles/fonts.css";
import Head from "next/head";
import Menu from "../components/menu.jsx";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Script from "next/script";
import { WalletContextProvider } from "../components/walletContext";
import { Provider } from "react-redux"; // Importing Provider
import { store } from '../redux/store';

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
  //maybe trigger on every access, to check raffle endings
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
      </ClientOnly>
    </Provider>
  );
}

export default MyApp;
