import fs from "fs/promises";
import path from "path";
import Link from "next/link";
import { HiArrowLeft, HiArrowRight, HiCheck, HiOutlineClock } from "react-icons/hi";
import SeoHead from "@/components/common/SeoHead";

const dataPath = () => path.join(process.cwd(), "public", "data", "blogdata.json");

const sectionId = (heading) =>
  heading
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export async function getStaticPaths() {
  try {
    const posts = JSON.parse(await fs.readFile(dataPath(), "utf8"));
    return {
      paths: (Array.isArray(posts) ? posts : []).map((post) => ({
        params: { id: String(post.id) },
      })),
      fallback: false,
    };
  } catch {
    return { paths: [], fallback: false };
  }
}

export async function getStaticProps({ params }) {
  try {
    const posts = JSON.parse(await fs.readFile(dataPath(), "utf8"));
    const post = Array.isArray(posts)
      ? posts.find((item) => String(item.id) === String(params.id))
      : null;
    return post ? { props: { post } } : { notFound: true };
  } catch {
    return { notFound: true };
  }
}

function ArticleBlock({ block }) {
  if (block.type === "image") {
    return (
      <figure className="editorial-article-inline-figure">
        <img
          src={block.src}
          alt={block.alt}
          width={block.width}
          height={block.height}
          loading="lazy"
          decoding="async"
        />
        {block.caption && <figcaption>{block.caption}</figcaption>}
      </figure>
    );
  }
  if (block.type === "subheading") return <h3 className="article-subheading">{block.text}</h3>;
  if (block.type === "list") {
    return (
      <ul className="article-list">
        {block.items.map((item, index) => <li key={`${index}-${item}`}>{item}</li>)}
      </ul>
    );
  }
  if (block.type === "decision") {
    return (
      <p className="article-decision">
        <strong>{block.label}</strong> {block.text}
      </p>
    );
  }
  return <p>{block.text}</p>;
}

export default function SinglePost({ post }) {
  const summary = post.description || post.mainDescription1 || post.title;
  const cover = post.cover?.startsWith("http")
    ? post.cover
    : `https://avienai.com${post.cover || "/logo.png"}`;
  const articleUrl = `https://avienai.com/blogs/${post.id}`;

  return (
    <>
      <SeoHead
        title={post.seoTitle || `${post.title} | Avien AI`}
        description={post.metaDescription || summary}
        path={`/blogs/${post.id}`}
        type="article"
        image={cover}
        imageAlt={post.coverAlt || `Cover image for ${post.title}`}
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.metaDescription || summary,
          image: cover,
          ...(post.date ? { datePublished: post.date } : {}),
          author: { "@type": "Organization", name: post.author || "Avien AI" },
          publisher: {
            "@type": "Organization",
            name: "Avien AI",
            url: "https://avienai.com",
            logo: { "@type": "ImageObject", url: "https://avienai.com/logo.png" },
          },
          mainEntityOfPage: articleUrl,
        }}
      />
      <main className="editorial-article-page">
        <div className="editorial-article-shell">
          <Link href="/blogs" className="editorial-article-back">
            <HiArrowLeft aria-hidden="true" /> All articles
          </Link>

          <header className="editorial-article-header">
            <div className="editorial-article-kicker">
              <span className="editorial-article-category">{post.category || "Insights"}</span>
              <span className="editorial-article-separator" aria-hidden="true">/</span>
              <span className="editorial-article-readtime"><HiOutlineClock aria-hidden="true" /> {post.readTime || "Article"}</span>
            </div>
            <h1>{post.title}</h1>
            <p className="editorial-article-summary">{summary}</p>
            <div className="editorial-article-byline">
              <img src={post.authorAvatar || "/logo.png"} alt="" width="42" height="42" />
              <span className="editorial-article-author">{post.author || "Avien AI"}</span>
              {post.reviewLabel && (
                <span className="editorial-reviewed-badge">
                  <HiCheck aria-hidden="true" /> {post.reviewLabel}
                </span>
              )}
              {post.date && <time dateTime={post.date}>{new Date(`${post.date}T00:00:00Z`).toLocaleDateString("en", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}</time>}
            </div>
          </header>

          {post.cover && (
            <figure className="editorial-article-cover">
              <img
                src={post.cover}
                alt={post.coverAlt || post.title}
                width={post.coverWidth || 1600}
                height={post.coverHeight || 900}
              />
              <figcaption>{post.coverCaption || "A visual comparison of a standard CRM interface and a tailored business workflow."}</figcaption>
            </figure>
          )}

          <div className="editorial-article-layout">
            {Array.isArray(post.sections) && post.sections.length > 0 && (
              <aside className="editorial-article-toc" aria-label="In this article">
                <p>IN THIS ARTICLE</p>
                <nav>
                  {post.sections.map((section) => (
                    <a key={section.heading} href={`#${sectionId(section.heading)}`}>{section.heading}</a>
                  ))}
                </nav>
              </aside>
            )}

            <article className="editorial-article-content">
              {Array.isArray(post.sections) && post.sections.length > 0 ? post.sections.map((section) => (
                <section key={section.heading} id={sectionId(section.heading)} className="editorial-article-section">
                  <h2>{section.heading}</h2>
                  {section.blocks.map((block, index) => <ArticleBlock key={`${block.type}-${index}`} block={block} />)}
                </section>
              )) : (
                <>
                  {post.description1 && <h2>{post.description1}</h2>}
                  {post.mainDescription1 && <p>{post.mainDescription1}</p>}
                  {post.description2 && <section className="editorial-article-section"><h2>{post.description2}</h2>{post.mainDescription2 && <p>{post.mainDescription2}</p>}</section>}
                </>
              )}

              <aside className="editorial-article-cta">
                <span>PLANNING A CRM OR ERP PROJECT?</span>
                <h2>Choose the right foundation for how your business works.</h2>
                <p>Talk with our team about your workflows, integrations, and project priorities.</p>
                <Link href="/custom-software" className="editorial-article-cta-link">
                  Explore custom software <HiArrowRight aria-hidden="true" />
                </Link>
              </aside>
            </article>
          </div>
        </div>
      </main>
    </>
  );
}
