import { Blog } from "@/sections"
import fs from "fs/promises"
import path from "path"
import SeoHead from "@/components/common/SeoHead"

const Blogs = ({ blogs }) => {
  return (
    <>
      <SeoHead
        title="Software Engineering & Research Insights | Avien AI"
        description="Read Avien AI perspectives on custom software, AI engineering, and responsible academic research practice."
        path="/blogs"
      />
      <Blog initialBlogs={blogs} />
    </>
  )
}

export async function getServerSideProps() {
  const dataPath = path.join(process.cwd(), "public", "data", "blogdata.json")
  try {
    const blogs = JSON.parse(await fs.readFile(dataPath, "utf8"))
    return { props: { blogs: Array.isArray(blogs) ? blogs : [] } }
  } catch {
    return { props: { blogs: [] } }
  }
}

export default Blogs
