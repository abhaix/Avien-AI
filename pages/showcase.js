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
      />
      <ShowCase />
    </>
  )
}

export default showcase
