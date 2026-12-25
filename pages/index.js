import Head from "next/head"
import { Hero } from "@/sections"
import SplashScreen from "@/components/SplashScreen"
import SeoHead from "@/components/common/SeoHead"
import fs from "fs/promises"
import path from "path"

export default function Home({ blogs }) {
  return (
    <>
      <SeoHead
        title="Custom CRM & ERP Software Development | Avien AI"
        description="Avien AI builds custom business software, including CRM and ERP systems, and provides technical research support for master's and PhD scholars."
        path="/"
        image="/images/service-custom-crm-erp.webp"
        imageAlt="Custom CRM and ERP business software service"
        structuredData={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": "https://avienai.com/#organization",
              name: "AvienAI",
              alternateName: "Avien AI",
              url: "https://avienai.com/",
              logo: "https://avienai.com/logo.png",
              email: "aavienai@gmail.com",
              telephone: "+91 6353279323",
              foundingDate: "2024",
              sameAs: [
                "https://www.instagram.com/avien_ai",
                "https://www.linkedin.com/company/avien-ai/",
                "https://github.com/Avien-ai",
              ],
            },
            {
              "@type": "WebSite",
              "@id": "https://avienai.com/#website",
              name: "Avien AI",
              url: "https://avienai.com/",
              publisher: { "@id": "https://avienai.com/#organization" },
              inLanguage: "en",
            },
          ],
        }}
      />
      <Head>
        <link
          rel="preload"
          as="image"
          href="/Extracted_Frames_WebP/frame_0030.webp"
          fetchPriority="high"
        />
      </Head>
      <SplashScreen />
      <Hero blogs={blogs} />
    </>
  )
}

export async function getStaticProps() {
  try {
    const dataPath = path.join(process.cwd(), "public", "data", "blogdata.json")
    const blogs = JSON.parse(await fs.readFile(dataPath, "utf8"))
    return { props: { blogs: Array.isArray(blogs) ? blogs : [] } }
  } catch {
    return { props: { blogs: [] } }
  }
}
