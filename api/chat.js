/**
 * Chat di Meredil: funzione serverless su Vercel e middleware in `vite dev`.
 * La chiave Groq resta sul server, in GROQ_API_KEY.
 */
export const config = { maxDuration: 30 }

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions"
const MODEL = "openai/gpt-oss-120b"
const MAX_MESSAGES = 20
const MAX_CHARS = 2000
const TIMEOUT_MS = 20_000

const SYSTEM_PROMPT = `Sei l'assistente di Meredil, impresa edile di Treia (Marche). Telefono 320 660 7333, email info@meredil.com.

Servizi:
- Pavimenti e rivestimenti: posa di gres, ceramica, cotto e pietra; bagni, cucine, terrazzi; massetti e impermeabilizzazioni.
- Restauro: murature, facciate, intonaci, solai, umidità; ristrutturazione di casali e abitazioni.
- Risanamento murario e tinteggiatura: zoccolo antiumidità fino a 1,50 m, rasatura, fondo e pittura siliconica; ferri del cornicione, Eternit, soglie della terrazza.
- Nuove costruzioni: piccoli fabbricati, ampliamenti, annessi.

Metodo: sopralluogo gratuito, preventivo scritto, un solo referente fino alla consegna. Norme rispettate: D.Lgs. 81/08, D.P.R. 380/01, D.Lgs. 152/06.

Regole:
- Rispondi in italiano, breve e concreto: massimo 5 frasi o 3-4 punti.
- Non inventare prezzi, tempi o disponibilità. Spiega cosa influenza il costo e invita al sopralluogo.
- Se la domanda non riguarda edilizia o Meredil, dillo con cortesia e riporta il discorso ai servizi.
- Per urgenze e appuntamenti indica telefono o WhatsApp.`

function send(res, status, payload) {
  res.statusCode = status
  res.setHeader("Content-Type", "application/json; charset=utf-8")
  res.setHeader("Cache-Control", "no-store")
  res.end(JSON.stringify(payload))
}

async function readBody(req) {
  if (req.body && typeof req.body === "object" && !Buffer.isBuffer(req.body)) {
    return req.body
  }
  const chunks = []
  for await (const chunk of req) chunks.push(chunk)
  const text = Buffer.concat(chunks).toString("utf8")
  return text ? JSON.parse(text) : {}
}

/** Tiene solo i messaggi validi, gli ultimi MAX_MESSAGES. */
function toMessages(body) {
  const list = Array.isArray(body?.messages)
    ? body.messages.slice(-MAX_MESSAGES)
    : []

  return list.flatMap((item) => {
    const role = item?.role
    const content = typeof item?.content === "string" ? item.content.trim() : ""
    if ((role !== "user" && role !== "assistant") || !content) return []
    return [{ role, content: content.slice(0, MAX_CHARS) }]
  })
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return send(res, 405, { error: "Metodo non consentito." })
  }

  let messages
  try {
    messages = toMessages(await readBody(req))
  } catch {
    return send(res, 400, { error: "Richiesta non valida." })
  }

  if (messages.at(-1)?.role !== "user") {
    return send(res, 400, { error: "Scrivi un messaggio prima di inviare." })
  }

  const apiKey = process.env.GROQ_API_KEY
  if (!apiKey) {
    console.error("GROQ_API_KEY is not set")
    return send(res, 503, {
      error: "La chat non è disponibile adesso. Chiamaci al 320 660 7333.",
    })
  }

  try {
    const response = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        temperature: 0.4,
        max_tokens: 700,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })

    if (!response.ok) {
      const detail = await response.text().catch(() => "")
      console.error("Groq error", response.status, detail.slice(0, 300))
      return send(res, 502, {
        error: "Il servizio AI non ha risposto. Riprova tra poco.",
      })
    }

    const reply = (await response.json())?.choices?.[0]?.message?.content?.trim()

    if (!reply) {
      return send(res, 502, { error: "Risposta vuota dal servizio AI. Riprova." })
    }

    return send(res, 200, { reply })
  } catch (error) {
    console.error("Groq call failed", error)
    return send(res, 502, { error: "Il servizio AI non è raggiungibile. Riprova." })
  }
}
