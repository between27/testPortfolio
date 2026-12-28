import {
  copyFileSync,
  existsSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const rawHtml = path.join(dist, "app.html");
const siteUrl = (process.env.SITE_URL || "https://aboudebug.com").replace(/\/+$/, "");

if (!existsSync(rawHtml)) {
  console.error("Build introuvable : dist/app.html");
  process.exit(1);
}

const MIME = {
  ".ttf": "font/ttf",
  ".woff2": "font/woff2",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
};

function dataUri(file) {
  const mime = MIME[path.extname(file).toLowerCase()] ?? "application/octet-stream";
  return `data:${mime};base64,${readFileSync(file).toString("base64")}`;
}

let html = readFileSync(rawHtml, "utf8");

if (siteUrl !== "https://aboudebug.com") {
  html = html.replaceAll("https://aboudebug.com", siteUrl);
}

// 1. Stylesheet -> <style>, en intégrant les éventuelles ressources url(...).
html = html.replace(
  /<link\s+rel="stylesheet"[^>]*href="\.\/(assets\/[^"]+\.css)"[^>]*>/g,
  (_match, href) => {
    const cssPath = path.join(dist, href);
    const css = readFileSync(cssPath, "utf8").replace(
      /url\(\.\/([^)"']+)\)/g,
      (urlMatch, file) => {
        const asset = path.join(path.dirname(cssPath), file);
        return existsSync(asset) ? `url(${dataUri(asset)})` : urlMatch;
      }
    );
    return `<style>${css.replace(/<\/style/gi, "<\\/style")}</style>`;
  }
);

// 2. Bundle JS -> script module en ligne.
html = html.replace(
  /<script\s+type="module"[^>]*src="\.\/(assets\/[^"]+\.js)"[^>]*><\/script>/g,
  (_match, src) => {
    const js = readFileSync(path.join(dist, src), "utf8").replace(
      /<\/script/gi,
      "<\\/script"
    );
    return `<script type="module">${js}</script>`;
  }
);

// 3. Favicon -> data URI s'il est encore un fichier séparé.
html = html.replace(
  /<link\s+rel="icon"[^>]*href="\.\/(assets\/[^"]+)"[^>]*>/g,
  (match, href) => {
    const asset = path.join(dist, href);
    return existsSync(asset)
      ? `<link rel="icon" href="${dataUri(asset)}" />`
      : match;
  }
);

// 4. Vérifie qu'il ne reste aucune ressource locale non intégrée.
const leftovers = [
  ...html.matchAll(/(?:src|href)="\.?\/?(assets\/[^"]+)"/g),
  ...html.matchAll(/url\(\.?\/?(assets\/[^)]+)\)/g),
].map((match) => match[1]);

if (leftovers.length > 0) {
  console.error("Ressources externes restantes :", [...new Set(leftovers)].join(", "));
  process.exit(1);
}

writeFileSync(path.join(dist, "index.html"), html, "utf8");
writeFileSync(path.join(root, "index.html"), html, "utf8");

// 5. Maintient robots.txt, sitemap.xml (avec lastmod du jour) et og-image.png dans dist/ et à la racine.
const today = new Date().toISOString().slice(0, 10);
const robotsContent = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${siteUrl}/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`;

writeFileSync(path.join(root, "robots.txt"), robotsContent, "utf8");
writeFileSync(path.join(dist, "robots.txt"), robotsContent, "utf8");
writeFileSync(path.join(root, "sitemap.xml"), sitemapContent, "utf8");
writeFileSync(path.join(dist, "sitemap.xml"), sitemapContent, "utf8");

const ogSource = path.join(root, "og-image.png");
if (existsSync(ogSource)) {
  copyFileSync(ogSource, path.join(dist, "og-image.png"));
}

// 6. Nettoie les fichiers intermédiaires.
rmSync(rawHtml, { force: true });
rmSync(path.join(dist, "assets"), { recursive: true, force: true });

const size = (statSync(path.join(dist, "index.html")).size / (1024 * 1024)).toFixed(1);
console.log(
  `Build autonome prêt : dist/index.html et index.html (${size} Mo) + robots.txt, sitemap.xml`
);
