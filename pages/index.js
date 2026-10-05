import { Hero } from "@/sections"
import SplashScreen from "@/components/SplashScreen"
import SeoHead from "@/components/common/SeoHead"

export default function Home() {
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
              name: "Avien AI",
              url: "https://avienai.com/",
              logo: "https://avienai.com/logo.png",
              email: "hello@avien.ai",
              telephone: "+91 9106952894",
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
      <SplashScreen />
      <Hero />
    </>
  )
}
