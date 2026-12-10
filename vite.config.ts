import { defineConfig, loadEnv, type Plugin } from "vite"
import react, { reactCompilerPreset } from "@vitejs/plugin-react"
import babel from "@rolldown/plugin-babel"
import { resolve } from "path"
import { pathToFileURL } from "url"
import tailwindcss from "@tailwindcss/vite"

/**
 * In `vite dev` non c'è Vercel: questo plugin serve `api/chat.js`
 * come middleware, così la chat funziona anche in locale.
 * La chiave arriva da `.env` (GROQ_API_KEY) o dall'ambiente.
 */
function chatApi(): Plugin {
  return {
    name: "meredil-chat-api",
    apply: "serve",
    configureServer(server) {
      const handlerUrl = pathToFileURL(
        resolve(import.meta.dirname, "api/chat.js")
      ).href

      server.middlewares.use("/api/chat", async (req, res) => {
        try {
          const module = (await import(/* @vite-ignore */ handlerUrl)) as {
            default: (req: unknown, res: unknown) => Promise<void>
          }
          await module.default(req, res)
        } catch (error) {
          server.config.logger.error(`chat api: ${String(error)}`)
          res.statusCode = 500
          res.setHeader("Content-Type", "application/json; charset=utf-8")
          res.end(JSON.stringify({ error: "Errore interno del server." }))
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Rende la chiave disponibile al middleware anche dal file .env locale.
  const env = loadEnv(mode, process.cwd(), "")
  if (!process.env.GROQ_API_KEY && env.GROQ_API_KEY) {
    process.env.GROQ_API_KEY = env.GROQ_API_KEY
  }

  return {
    plugins: [
      react(),
      babel({ presets: [reactCompilerPreset()] }),
      tailwindcss(),
      chatApi(),
    ],
    resolve: {
      alias: {
        "~": resolve(import.meta.dirname, "./src"),
      },
    },
  }
})
