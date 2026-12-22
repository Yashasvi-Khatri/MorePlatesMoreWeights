// Vercel serverless function: meal text -> nutrition via Gemini (free tier). Only logged-in users can call it.
const PROMPT = `You are a nutrition database for an Indian user. Split the meal into items. For each item estimate the TOTAL nutrition for the whole quantity eaten, using standard Indian/USDA values; assume typical Indian home preparation when unspecified (full-cream milk, home-style roti, etc).
Return ONLY a JSON array of {"n": short name with quantity, "v": [kcal, protein_g, carbs_g, fat_g, fiber_g, calcium_mg, iron_mg, potassium_mg, magnesium_mg, zinc_mg, sodium_mg], "x": [caffeine_mg, vitaminD_IU, vitaminK_ug, vitaminE_mg, vitaminC_mg]} with exactly 11 numbers in v and 5 in x. Estimate x for every item (0 if negligible; coffee/tea/energy drinks have caffeine, eggs/dairy/fish have D, greens have K, oils/nuts have E, fruits/veg have C).
Meal: `;
const coachPrompt = g => `You are a blunt, old-school bodybuilding coach (golden-era mindset, evidence-based) advising a 21-year-old Indian male who is ${g == "cut" ? "cutting — in a calorie deficit, keeping protein high and lifting heavy" : g == "maintain" ? "maintaining his weight — holding steady with high protein" : "bulking — adding size"}. From the stats below give 5 short, specific, actionable suggestions, using Indian foods where relevant (roti, dal, curd, paneer, milk, chicken, whey, soya, banana, peanuts). Plain text, one suggestion per line starting with "- ", no markdown, under 130 words.
Stats: `;
module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).end();
  const tok = (req.headers.authorization || "").replace("Bearer ", "");
  const u = await fetch(process.env.SUPABASE_URL + "/auth/v1/user", { headers: { Authorization: "Bearer " + tok, apikey: process.env.SUPABASE_ANON_KEY } });
  if (!u.ok) return res.status(401).json({ error: "Not logged in" });
  const body = req.body || {};
  const coach = body.mode === "coach";
  const text = String(body.text || "").slice(0, coach ? 2500 : 600);
  if (!text) return res.status(400).json({ error: "Empty input" });
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
      body: JSON.stringify({ contents: [{ parts: [{ text: (coach ? coachPrompt((text.match(/goal (bulk|cut|maintain)/) || [])[1] || "bulk") : PROMPT) + text }] }], generationConfig: coach ? { temperature: 0.7 } : { responseMimeType: "application/json", temperature: 0.2 } }),
    });
    const j = await r.json();
    if (!r.ok) return res.status(502).json({ error: (j.error && j.error.message) || "Gemini error" });
    if (coach) return res.status(200).json({ text: String(j.candidates[0].content.parts[0].text || "").slice(0, 2000) });
    let a = JSON.parse(j.candidates[0].content.parts[0].text);
    if (!Array.isArray(a)) a = a.items || [];
    const items = a.filter(x => x && Array.isArray(x.v) && x.v.length >= 11)
      .map(x => ({ n: String(x.n || "Food").slice(0, 80), v: x.v.slice(0, 11).map(z => Math.max(0, +z || 0)), x: (Array.isArray(x.x) ? x.x : []).slice(0, 5).map(z => Math.max(0, +z || 0)) }));
    res.status(200).json({ items });
  } catch (e) { res.status(500).json({ error: coach ? "Coach unavailable right now" : "Could not analyse that meal" }); }
};
