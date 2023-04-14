import { forwardRef } from "react";
// next
import Head from "next/head";
// @mui
import { Box } from "@mui/material";
import React from "react";
import { Web3Provider } from "@/contexts/Web3Context";
import { TwitterProvider } from "@/contexts/TwitterContext";

// ---------------
// eslint-disable-next-line react/display-name
const Page = forwardRef(
  (
    {
      children,
      title = "",
      ...other
    }: {
      children: React.ReactNode;
      title?: string;
    },
    ref
  ) => {
    return (
      <>
        <Head>
          <title>{`${title} | ${process.env.NEXT_PUBLIC_PROJECT_NAME}`}</title>
          <meta name="title" content={title} />
        </Head>

        <Box ref={ref} {...other} className="versionTwo">
          <Web3Provider>
            <TwitterProvider>{children}</TwitterProvider>
          </Web3Provider>
        </Box>
      </>
    );
  }
);

export default Page;
