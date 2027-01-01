export default async function handler(req, res) {
  const origin = req.headers.origin || "";
  res.setHeader("Access-Control-Allow-Origin", origin);
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Content-Type", "application/json");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  const token = process.env.TURNIX_API_TOKEN;
  if (!token) {
    return res.status(500).json({ error: "Missing TURNIX_API_TOKEN" });
  }

  const upstream = await fetch("https://turnix.io/api/v1/credentials/ice", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ ttl: 300 }),
  });

  const text = await upstream.text();
  return res.status(upstream.status).send(text);
}
