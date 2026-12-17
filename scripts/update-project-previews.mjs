import { writeFile } from "node:fs/promises";

const projects = [
  { slug: "student-clearance-system", url: "https://enhanced-online-student-clearance-system.onrender.com/", title: "Enhanced Online Student Clearance System", description: "Online clearance and graduation application system for a university." },
  { slug: "trendingbriefings", url: "https://trendingbriefings.onrender.com/", title: "TrendingBriefings", description: "A Kenyan digital publication built on a custom Node.js content stack." },
  { slug: "vifinity", url: "https://vifinity-agency.onrender.com/", title: "Vifinity", description: "Digital agency website focused on responsive front-end and UI/UX." },
  { slug: "murcc-graphics", url: "https://murccgraphics.onrender.com/", title: "Murcc Graphics", description: "Portfolio and business website for a graphic designer, with a CMS backend." }
];

function readMeta(html, key) {
  const tags = html.match(/<meta\b[^>]*>/gi) || [];
  for (const tag of tags) {
    const property = tag.match(/\b(?:property|name)\s*=\s*["']([^"']+)["']/i);
    const content = tag.match(/\bcontent\s*=\s*["']([^"']*)["']/i);
    if (property && content && property[1].toLowerCase() === key) return content[1]
      .replaceAll("&amp;", "&")
      .replaceAll("&quot;", '"')
      .replaceAll("&#39;", "'")
      .replaceAll("&lt;", "<")
      .replaceAll("&gt;", ">");
  }
  return "";
}

const previews = {};
for (const project of projects) {
  const preview = { url: project.url, title: project.title, description: project.description, image_url: "" };
  try {
    const response = await fetch(project.url, {
      headers: { "user-agent": "Mozilla/5.0 (compatible; PortfolioPreviewBot/1.0)" },
      signal: AbortSignal.timeout(15000),
      redirect: "follow"
    });
    if (response.ok) {
      const html = await response.text();
      preview.title = readMeta(html, "og:title") || readMeta(html, "twitter:title") || project.title;
      preview.description = readMeta(html, "og:description") || readMeta(html, "description") || project.description;
      const image = readMeta(html, "og:image") || readMeta(html, "twitter:image");
      if (image) {
        const resolved = new URL(image, response.url);
        if (resolved.protocol === "https:") preview.image_url = resolved.href;
      }
    }
  } catch {}
  previews[project.slug] = preview;
}

await writeFile("data/project-previews.json", JSON.stringify(previews, null, 2) + "\n");
