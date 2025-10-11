const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

/**
 * Translate text via backend API
 */
export async function translateText(text, targetLang, sourceLang = "auto") {
  if (!text?.trim() || targetLang === "en") return text;

  try {
    const res = await fetch(`${API_BASE_URL}/api/translate`, { // <- use API_BASE_URL
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, targetLang, sourceLang }),
    });

    if (!res.ok) {
      console.error("Translation API failed:", res.statusText);
      return text;
    }

    const data = await res.json();
    return data.translatedText || text;
  } catch (err) {
    console.error("Translation error:", err);
    return text;
  }
}

/**
 * Fetch suggestions from backend
 */
export async function fetchSuggestions(queryFragment, lang = "en") {
  const url = `${API_BASE_URL}/api/suggest?q=${encodeURIComponent(queryFragment)}&lang=${lang}`;
  const res = await fetch(url);

  if (!res.ok) throw new Error("Failed to fetch suggestions");

  const data = await res.json();
  return data.suggestions || [];
}

/**
 * Process natural language query via backend
 */
export async function processNLQuery(query, diagnosisCode = null, lang = "en") {
  const translatedQuery = lang !== "en" ? await translateText(query, "en") : query;

  const payload = { query: translatedQuery };
  if (diagnosisCode) payload.diagnosis_code = diagnosisCode;

  const res = await fetch(`${API_BASE_URL}/api/query`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.detail || "Query failed");

  // Translate conditions back to user language if needed
  if (data?.patients?.length && lang !== "en") {
    await Promise.all(
      data.patients.map(async (p) => {
        if (p.condition) p.condition = await translateText(p.condition, lang);
      })
    );
  }

  return data;
}
