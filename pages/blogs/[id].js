import fs from "fs/promises";
import path from "path";
import SeoHead from "@/components/common/SeoHead";

export async function getServerSideProps({ params }) {
  const dataPath = path.join(process.cwd(), "public", "data", "blogdata.json");
  try {
    const posts = JSON.parse(await fs.readFile(dataPath, "utf8"));
    const post = Array.isArray(posts)
      ? posts.find((item) => String(item.id) === String(params.id))
      : null;
    if (!post) return { notFound: true };
    return { props: { post } };
  } catch {
    return { notFound: true };
  }
}

export default function SinglePost({ post }) {
  const description = post.mainDescription1 || post.description1 || post.title;
  const normalizedDescription = String(description).trim().replace(/\s+/g, " ");
  const metaDescription = normalizedDescription.length <= 157
    ? normalizedDescription
    : `${normalizedDescription.slice(0, 154).replace(/\s+\S*$/, "")}…`;
  const cover = post.cover?.startsWith("http")
    ? post.cover
    : `https://avienai.com${post.cover || "/logo.png"}`;

  return (
    <>
      <SeoHead
        title={`${post.title} | Avien AI`}
        description={metaDescription}
        path={`/blogs/${post.id}`}
        type="article"
        image={cover}
        imageAlt={`Cover image for ${post.title}`}
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description,
          image: cover,
          datePublished: post.date,
          ...(post.author
            ? { author: { "@type": "Person", name: post.author } }
            : { author: { "@type": "Organization", name: "Avien AI" } }),
          publisher: {
            "@type": "Organization",
            name: "Avien AI",
            url: "https://avienai.com",
            logo: { "@type": "ImageObject", url: "https://avienai.com/logo.png" },
          },
          mainEntityOfPage: `https://avienai.com/blogs/${post.id}`,
        }}
      />
      <main className="post-details bg-top">
        <article className="container">
          <header className="heading-title">
            <p className="titleSm">
              {post.category}{post.date ? ` / ${post.date}` : ""}
              {post.author ? ` / By ${post.author}` : ""}
            </p>
            <h1 className="title title-bg">{post.title}</h1>
            {post.cover && (
              <div className="img py">
                <img src={post.cover} alt={post.title} width="100%" height="100%" className="round" />
              </div>
            )}
          </header>
          <section className="desc">
            {post.description1 && <h2 className="titleSm">{post.description1}</h2>}
            {post.mainDescription1 && <p className="desc-p">{post.mainDescription1}</p>}
          </section>
          {post.description2 && (
            <section className="heading-title">
              <div className="desc">
                <h2 className="titleSm">{post.description2}</h2>
                {post.mainDescription2 && <p className="desc-p">{post.mainDescription2}</p>}
              </div>
            </section>
          )}
        </article>
      </main>
    </>
  );
}
