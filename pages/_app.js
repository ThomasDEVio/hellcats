import '../styles/globals.css'
import '../styles/fonts.css'
import Head from 'next/head'
import Menu from '../components/menu.jsx'
import React, { Component, useState, useEffect } from "react";

console.log(process.env.NEXT_PUBLIC_PREFIX)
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
        <title>HellCats</title>
        <meta name="description" content="HellCats official website #RAISEHELL" />
        <link rel="icon" href={process.env.NEXT_PUBLIC_PREFIX+"/favicon.png"} />
        <script defer data-domain="hellcatsnft.com" src="https://plausible.thomasdev.io/js/plausible.js"></script>

      </Head>
      <Menu />
      <Component {...pageProps} />
    </ClientOnly>
  )
}

export default MyApp
