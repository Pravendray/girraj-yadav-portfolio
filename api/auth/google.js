import { createSession, setSessionCookie, isAllowedOrigin } from "../_auth.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!isAllowedOrigin(req)) return res.status(403).json({ error: "Origin not allowed" });
  try {
    const credential = req.body?.credential;
    if (typeof credential !== "string" || credential.length > 10000) return res.status(400).json({ error: "Missing Google credential" });
    const verify = await fetch("https://oauth2.googleapis.com/tokeninfo?id_token=" + encodeURIComponent(credential));
    if (!verify.ok) return res.status(401).json({ error: "Google token verification failed" });
    const claims = await verify.json();
    if (claims.aud !== process.env.GOOGLE_CLIENT_ID || claims.email !== "p.yprav@gmail.com" || claims.email_verified !== "true") {
      return res.status(403).json({ error: "This Google account is not authorised to administer the portfolio." });
    }
    setSessionCookie(res, createSession(claims.email));
    return res.status(200).json({ email: claims.email });
  } catch (error) {
    console.error("Google admin sign-in error:", error);
    return res.status(500).json({ error: "Unable to complete sign-in." });
  }
}
