import { Blog } from "@/sections"
import fs from "fs/promises"
import path from "path"
import SeoHead from "@/components/common/SeoHead"

const Blogs = ({ blogs }) => {
  return (
    <>
      <SeoHead
        title="Business Software & CRM Insights | Avien AI"
        description="Practical guidance on choosing and building custom CRM, ERP, and business software from Avien AI."
        path="/blogs"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://avienai.com/" },
            { "@type": "ListItem", position: 2, name: "Blog", item: "https://avienai.com/blogs" },
          ],
        }}
      />
      <Blog initialBlogs={blogs} />
    </>
  )
}

export async function getStaticProps() {
  const dataPath = path.join(process.cwd(), "public", "data", "blogdata.json")
  try {
    const blogs = JSON.parse(await fs.readFile(dataPath, "utf8"))
    return { props: { blogs: Array.isArray(blogs) ? blogs : [] } }
  } catch {
    return { props: { blogs: [] } }
  }
}

export default Blogs
