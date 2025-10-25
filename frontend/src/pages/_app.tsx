import React from 'react';
import Head from 'next/head';
import '../styles/globals.css';

export default function _app({ Component, pageProps }: any) {
  return (
    <>
      <Head>
        <title>TuringMind - AI-Enhanced Turing Machine Platform</title>
        <meta name="description" content="Create, visualize, and simulate Turing Machines with AI-powered optimization and natural language understanding." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Component {...pageProps} />
    </>
  );
}
