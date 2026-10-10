import { ShowCase } from "@/sections"
import React from "react"
import SeoHead from "@/components/common/SeoHead"

const showcase = () => {
  return (
    <>
      <SeoHead
        title="Software Projects & Case Studies | Avien AI"
        description="Explore selected Avien AI software projects, including web applications, SaaS products, and digital platforms."
        path="/showcase"
        image="/images/company-portfolio_cover.webp"
        imageAlt="Selected software projects built by Avien AI"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://avienai.com/" },
            { "@type": "ListItem", position: 2, name: "Showcase", item: "https://avienai.com/showcase" },
          ],
        }}
      />
      <ShowCase />
    </>
  )
}

export default showcase
