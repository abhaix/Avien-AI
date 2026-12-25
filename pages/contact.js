import React from "react";
import SeoHead from "@/components/common/SeoHead";
import { Contact } from "@/sections";

const ContactPage = () => {
  return (
    <>
      <SeoHead
        title="Contact Us | Avien AI - Vadodara, Gujarat"
        description="Contact Avien AI for custom CRM & ERP software engineering, AI automation, and master's or PhD technical research support. Call +91 6353279323 or visit Radha Residency, Vadodara, Gujarat."
        path="/contact"
        image="/images/service-custom-crm-erp.webp"
        imageAlt="Contact Avien AI - Software and Technical Research Agency"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            "@id": "https://avienai.com/contact#webpage",
            url: "https://avienai.com/contact",
            name: "Contact Avien AI",
            description:
              "Contact Avien AI for custom business software, CRM, ERP, and technical research support. Call +91 6353279323, email aavienai@gmail.com, or visit Radha Residency, Vadodara, Gujarat 390014.",
            mainEntity: {
              "@type": "Organization",
              "@id": "https://avienai.com/#organization",
              name: "AvienAI",
              alternateName: "Avien AI",
              url: "https://avienai.com/",
              telephone: "+91 6353279323",
              email: "aavienai@gmail.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Radha Residency, Tower 3, I/403, Air Force Area",
                addressLocality: "Vadodara",
                addressRegion: "Gujarat",
                postalCode: "390014",
                addressCountry: "IN",
              },
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                ],
                opens: "09:00",
                closes: "19:00",
              },
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://avienai.com/" },
              { "@type": "ListItem", position: 2, name: "Contact", item: "https://avienai.com/contact" },
            ],
          },
        ]}
      />
      <Contact />
    </>
  );
};

export default ContactPage;
