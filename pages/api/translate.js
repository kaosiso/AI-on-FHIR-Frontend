export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const { text, targetLang, sourceLang = "auto" } = req.body;

  try {
    const response = await fetch(`${process.env.GOOGLE_API_URL}?key=${process.env.GOOGLE_API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        q: text,
        source: sourceLang,
        target: targetLang,
        format: "text",
      }),
    });

    const data = await response.json();
    const translatedText = data?.data?.translations?.[0]?.translatedText || text;

    res.status(200).json({ translatedText });
  } catch (error) {
    console.error(error);
    res.status(500).json({ translatedText: text });
  }
}
