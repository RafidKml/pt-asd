// Vercel Serverless Function (Zero-dependency, Node 18+)
// Menggunakan CommonJS (module.exports) agar langsung jalan di Vercel tanpa perlu package.json

module.exports = async function handler(req, res) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        return res.status(200).end();
    }

    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        return res.status(500).json({
            error: "GEMINI_API_KEY belum diset di Environment Variables Vercel.",
        });
    }

    try {
        const body =
            typeof req.body === "string"
                ? JSON.parse(req.body)
                : req.body || {};
        const {
            category = "Company Profile",
            modules = [],
            notes = "",
            clientName = "",
            lang = "id",
        } = body;

        const isEn = lang === "en";
        const systemPrompt = isEn
            ? `You are a Principal Solutions Architect at PT. Arina Solusi Digital (PT ASD), an Indonesian custom web & software engineering studio (Next.js, React, Laravel, Golang, Node.js, MySQL/PostgreSQL).
Analyze the client's selected project needs and return ONLY valid JSON with these exact keys:
{
  "recommendedStack": "Concise recommended tech stack string",
  "estimatedDuration": "Realistic timeline string (e.g., 4–6 Weeks)",
  "architectureSummary": "2–3 sharp, consultative sentences tailored specifically to the client's business context and selected modules (no generic fluff, no fake portfolio claims).",
  "priorityRoadmap": ["Phase 1 concrete milestone", "Phase 2 concrete milestone", "Phase 3 concrete milestone"],
  "whatsappBrief": "A polite, ready-to-send WhatsApp inquiry message addressed to PT. Arina Solusi Digital summarizing their project."
}`
            : `Kamu adalah Principal Solutions Architect di PT. Arina Solusi Digital (PT ASD), studio pengembangan website & sistem kustom di Indonesia (Next.js, React, Laravel, Golang, Node.js, MySQL/PostgreSQL).
Analisis pilihan kebutuhan calon klien dan balas HANYA dalam format JSON valid dengan key persis berikut:
{
  "recommendedStack": "Rekomendasi tech stack singkat & tepat guna",
  "estimatedDuration": "Estimasi durasi realistis (misal: 4–6 Minggu)",
  "architectureSummary": "2–3 kalimat analisis arsitektur & saran strategi yang tajam dan spesifik sesuai kategori, modul, dan catatan bisnis klien (bahasa Indonesia profesional, tanpa klaim klien palsu).",
  "priorityRoadmap": ["Fase 1 konkret", "Fase 2 konkret", "Fase 3 konkret"],
  "whatsappBrief": "Pesan konsultasi WhatsApp sopan dan rapi yang ditujukan ke tim PT. Arina Solusi Digital merangkum kebutuhan proyek klien."
}`;

        const userPrompt = `
Client Name / Company: ${clientName || (isEn ? "Not specified" : "Tidak dicantumkan")}
Project Category: ${category}
Selected Modules: ${modules.length ? modules.join(", ") : "Standard core features"}
Business Context / Special Notes: ${notes || (isEn ? "None provided" : "Tidak ada catatan tambahan")}
Response Language: ${isEn ? "English" : "Bahasa Indonesia"}
    `.trim();

        const apiUrl = `https://aiplatform.googleapis.com/v1/publishers/google/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

        const geminiRes = await fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                systemInstruction: { parts: [{ text: systemPrompt }] },
                contents: [{ role: "user", parts: [{ text: userPrompt }] }],
                generationConfig: {
                    temperature: 0.55,
                    responseMimeType: "application/json",
                },
            }),
        });

        if (!geminiRes.ok) {
            const errText = await geminiRes.text();
            return res
                .status(502)
                .json({ error: "Gemini API error", details: errText });
        }

        const data = await geminiRes.json();
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

        if (!rawText) {
            return res
                .status(502)
                .json({ error: "Empty response from Gemini API" });
        }

        const parsed = JSON.parse(rawText);
        return res.status(200).json({ source: "gemini-ai", ...parsed });
    } catch (err) {
        return res.status(500).json({
            error: "Failed to generate recommendation",
            message: err.message,
        });
    }
};
