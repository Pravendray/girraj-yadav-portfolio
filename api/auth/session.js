import { readSession, clearSessionCookie, isAllowedOrigin } from "../_auth.js";

export default function handler(req, res) {
  if (req.method === "GET") {
    const session = readSession(req);
    return session ? res.status(200).json({ email: session.email }) : res.status(401).json({ error: "Not signed in" });
  }
  if (req.method === "POST") {
    if (!isAllowedOrigin(req)) return res.status(403).json({ error: "Origin not allowed" });
    clearSessionCookie(res);
    return res.status(200).json({ ok: true });
  }
  return res.status(405).json({ error: "Method not allowed" });
}
