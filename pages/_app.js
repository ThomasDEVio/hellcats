import '../styles/globals.css'
import '../styles/fonts.css'
import Head from 'next/head'
import Menu from '../components/menu.jsx'
import React, { Component, useState, useEffect } from "react";
import { useRouter } from 'next/router';
import  Script  from 'next/script';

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

  return (
    <ClientOnly>
      <Head>
        <title>HellCats</title>
        <meta name="description" content="HellCats official website #RAISEHELL" />
        <link rel="icon" href={process.env.NEXT_PUBLIC_PREFIX+"/favicon.png"} />

      </Head>
      
      <Script strategy="lazyOnload"  src="https://plausible.thomasdev.io/js/plausible.js"/>
      {router.pathname === '/staking_test' ? <Menu web3={true} /> : <Menu />}

      <Component {...pageProps} />
    </ClientOnly>
  )
}

export default MyApp
