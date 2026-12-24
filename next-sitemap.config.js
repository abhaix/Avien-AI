const fs = require("fs");
const path = require("path");

module.exports = {
  siteUrl: "https://avienai.com",
  generateRobotsTxt: true,
  // Avoid publishing generation dates as page modification dates.
  autoLastmod: false,
  changefreq: undefined,
  exclude: ["/about", "/api/*", "/blogs/*", "/admin", "/admin/*"],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },
    ],
  },
  additionalPaths: async () => {
    const dataPath = path.join(process.cwd(), "public", "data", "blogdata.json");
    const staticRoutes = [
      { loc: "/" },
      { loc: "/agency" },
      { loc: "/services" },
      { loc: "/edtech" },
      { loc: "/edtech/machine-learning-deep-learning" },
      { loc: "/edtech/building-fine-tuning-llms" },
      { loc: "/edtech/rag-agentic-ai" },
      { loc: "/edtech/training" },
      { loc: "/custom-software" },
      { loc: "/research-support" },
      { loc: "/showcase" },
      { loc: "/blogs" },
      { loc: "/contact" },
      { loc: "/privacy" },
      { loc: "/terms" },
      { loc: "/security" },
    ];
    try {
      const posts = JSON.parse(fs.readFileSync(dataPath, "utf8"));
      const blogPaths = Array.isArray(posts)
        ? posts
            .filter((post) => post && post.id && post.title)
            .map((post) => {
              return { loc: `/blogs/${encodeURIComponent(String(post.id))}` };
            })
        : [];
      return [...staticRoutes, ...blogPaths];
    } catch {
      return staticRoutes;
    }
  },
};
