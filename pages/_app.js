import Layout from "@/components/common/Layout"
import Script from "next/script"
import Head from "next/head"
import "@/styles/main.scss"
import { useRouter } from "next/router"

export default function App({ Component, pageProps }) {
  const router = useRouter()
  const isPrivateUtilityPage = router.pathname === "/admin" || router.pathname === "/signin"

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes" />
        <meta name="theme-color" content="#030509" />
        <title>Avien AI - Next-Gen Autonomous AI & Digital Engineering</title>
        {isPrivateUtilityPage && <meta name="robots" content="noindex,follow" />}
        <link rel="icon" href="/favicon.ico?v=6" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png?v=6" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png?v=6" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=6" />
        <link rel="shortcut icon" href="/favicon.ico?v=6" />
      </Head>
      <Script strategy="afterInteractive" src="https://www.googletagmanager.com/gtag/js?id=G-2NECK0FWZ6" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', 'G-2NECK0FWZ6');
        `}
      </Script>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </>
  )
}
