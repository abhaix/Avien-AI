const fs = require("fs");
const path = require("path");

module.exports = {
  siteUrl: "https://avienai.com",
  generateRobotsTxt: true,
  // Avoid publishing generation dates as page modification dates.
  autoLastmod: false,
  changefreq: undefined,
  exclude: ["/about", "/admin", "/signin", "/api/*", "/blogs/*"],
  additionalPaths: async () => {
    const dataPath = path.join(process.cwd(), "public", "data", "blogdata.json");
    try {
      const posts = JSON.parse(fs.readFileSync(dataPath, "utf8"));
      const blogPaths = Array.isArray(posts)
        ? posts
            .filter((post) => post && post.id && post.title)
            .map((post) => {
              return { loc: `/blogs/${encodeURIComponent(String(post.id))}` };
            })
        : [];
      return [{ loc: "/custom-software" }, { loc: "/research-support" }, ...blogPaths];
    } catch {
      return [{ loc: "/custom-software" }, { loc: "/research-support" }];
    }
  },
};
