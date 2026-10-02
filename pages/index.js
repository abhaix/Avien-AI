import { Hero } from "@/sections"
import Head from "next/head"
import SplashScreen from "@/components/SplashScreen"

export default function Home() {
  return (
    <>
      <Head>
        <title>Avien AI - Next-Gen Autonomous AI & Digital Engineering</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes" />
        <meta name="description" content="Engineering next-generation AI agents, autonomous multi-agent swarms, and enterprise neural knowledge engines." />
      </Head>
      <SplashScreen />
      <Hero />
    </>
  )
}
// 