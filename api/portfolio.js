import { readSession, isAllowedOrigin } from "./_auth.js";

const FILE_PATH = "public/portfolio.json";
const API = "https://api.github.com";

async function githubRequest(path, options = {}) {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error("GITHUB_TOKEN is not configured in Vercel.");
  return fetch(API + path, {
    ...options,
    headers: {
      Authorization: "Bearer " + token,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      ...(options.headers || {})
    }
  });
}

export default async function handler(req, res) {
  if (req.method === "GET") return res.status(405).json({ error: "Portfolio is served as a static public JSON file." });
  if (req.method !== "PUT") return res.status(405).json({ error: "Method not allowed" });
  if (!isAllowedOrigin(req)) return res.status(403).json({ error: "Origin not allowed" });
  const session = readSession(req);
  if (!session) return res.status(401).json({ error: "Admin sign-in required" });
  const data = req.body;
  if (!data || typeof data !== "object" || !data.profile || !Array.isArray(data.films)) {
    return res.status(400).json({ error: "Invalid portfolio data" });
  }
  try {
    const repo = process.env.GITHUB_REPO || "Pravendray/girraj-yadav-portfolio";
    const branch = process.env.GITHUB_BRANCH || "main";
    const current = await githubRequest(`/repos/${repo}/contents/${FILE_PATH}?ref=${encodeURIComponent(branch)}`);
    if (!current.ok) throw new Error("Could not read portfolio JSON from GitHub: " + current.status);
    const currentFile = await current.json();
    const encoded = Buffer.from(JSON.stringify(data, null, 2) + "\n").toString("base64");
    const updated = await githubRequest(`/repos/${repo}/contents/${FILE_PATH}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: "Update portfolio content from admin",
        content: encoded,
        sha: currentFile.sha,
        branch
      })
    });
    if (!updated.ok) {
      const detail = await updated.text();
      throw new Error("GitHub save failed: " + updated.status + " " + detail.slice(0, 300));
    }
    return res.status(200).json({ ok: true, message: "Portfolio saved to GitHub. Vercel will redeploy automatically." });
  } catch (error) {
    console.error("Portfolio save error:", error);
    return res.status(500).json({ error: "Could not save portfolio changes. " + error.message });
  }
}
