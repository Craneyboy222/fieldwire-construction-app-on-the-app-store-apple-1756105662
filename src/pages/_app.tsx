import { AppProps } from 'next/app';
import Head from 'next/head';
import '../styles/globals.css';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>Enterprise Application</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Enterprise-grade application for project management" />
      </Head>
      <Component {...pageProps} />
    </>
  );
}

export default MyApp;