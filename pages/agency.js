import { Agency } from "@/sections"
import SeoHead from "@/components/common/SeoHead"

const AgencyPage = () => {
  return (
    <>
      <SeoHead
        title="About Avien AI | Custom Software & Research Support"
        description="Learn about AvienAI (also referred to as Avien AI) and our custom business software and academic research support services."
        path="/agency"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://avienai.com/" },
            { "@type": "ListItem", position: 2, name: "About Agency", item: "https://avienai.com/agency" },
          ],
        }}
      />
      <Agency />
    </>
  )
}

export default AgencyPage
