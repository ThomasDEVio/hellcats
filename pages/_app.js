import '../styles/globals.css'
import Head from 'next/head'
import Menu from '../components/menu.jsx'
import React, { Component, useState, useEffect } from "react";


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
  return (
    <ClientOnly>
      <Head>
        <title>HELL CATS</title>
        <meta name="description" content="Hell Cats official website #RAISEHELL" />
        <link rel="icon" href="/hellcats/favicon.png" />
      </Head>
      <Menu />
      <Component {...pageProps} />
    </ClientOnly>
  )
}

export default MyApp
