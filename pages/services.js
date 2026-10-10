import Services from "@/sections/Services"
import React from "react"
import SeoHead from "@/components/common/SeoHead"

const services = () => {
  return (
    <>
      <SeoHead
        title="Custom Software, CRM, ERP & Research Support | Avien AI"
        description="Explore Avien AI's custom CRM and ERP development, web and AI engineering, and technical research support for master's and PhD scholars."
        path="/services"
        image="/images/service-custom-crm-erp.webp"
        imageAlt="Avien AI custom business software services"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://avienai.com/" },
            { "@type": "ListItem", position: 2, name: "Services", item: "https://avienai.com/services" },
          ],
        }}
      />
      <Services />
    </>
  )
}

export default services
