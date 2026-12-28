import { writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Synchronise automatiquement les dépôts GitHub publics taggés `portfolio`
 * dans `src/data/github.generated.json` afin que le site reste à jour sans
 * dépendre d'un appel réseau au chargement de la page.
 *
 * Usage :
 *   pnpm sync:github
 *   GITHUB_USER=between27 GITHUB_TOPIC=portfolio pnpm sync:github
 */
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outFile = path.join(root, "src", "data", "github.generated.json");

const username = process.env.GITHUB_USER || "between27";
const topic = (process.env.GITHUB_TOPIC || "portfolio").toLowerCase();
const excluded = new Set(["amena-webpage", "amena-webpage1", "amena-webpage3"]);

const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "aboudebug-portfolio-sync",
  ...(process.env.GITHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {}),
};

async function main() {
  const url = `https://api.github.com/users/${encodeURIComponent(
    username
  )}/repos?per_page=100&sort=pushed`;

  const response = await fetch(url, { headers });
  if (!response.ok) {
    throw new Error(`GitHub API ${response.status}: ${await response.text()}`);
  }

  const raw = await response.json();
  const candidates = raw.filter(
    (repo) => !repo.fork && !repo.archived && !excluded.has(repo.name)
  );

  const tagged = candidates.filter((repo) =>
    Array.isArray(repo.topics)
      ? repo.topics.map((t) => String(t).toLowerCase()).includes(topic)
      : false
  );

  const selected = (tagged.length > 0 ? tagged : candidates.slice(0, 4)).map(
    (repo) => ({
      name: repo.name,
      description:
        repo.description || "Dépôt public synchronisé depuis GitHub.",
      url: repo.html_url,
      homepage: repo.homepage || undefined,
      language: repo.language || undefined,
      topics: Array.isArray(repo.topics) ? repo.topics : [],
      stars: Number(repo.stargazers_count || 0),
      updatedAt: repo.pushed_at || repo.updated_at,
    })
  );

  const payload = {
    updatedAt: new Date().toISOString(),
    username,
    repos: selected,
  };

  writeFileSync(outFile, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  console.log(
    `Synchronisé ${selected.length} dépôt(s) depuis github.com/${username} (${
      tagged.length > 0 ? `topic "${topic}"` : "récents"
    }) -> src/data/github.generated.json`
  );
}

main().catch((error) => {
  console.error("Échec de la synchronisation GitHub :", error.message);
  process.exit(1);
});
