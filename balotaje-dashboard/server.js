import express from "express";
import compression from "compression";
import morgan from "morgan";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || Number((process.argv.find(a=>a.startsWith("--port="))||"").split("=")[1]) || 8080;

// Middlewares
app.use(compression());
app.use(morgan("tiny"));

// Static files
app.use(express.static("public", { extensions: ["html"], maxAge: 0 }));

/**
 * Proxy simple hacia el endpoint oficial del OEP para evitar CORS en el navegador.
 * No cachea en servidor; el front controla la frecuencia (minuto a minuto).
 */
app.get("/api/resultados/presidente", async (req, res) => {
  try {
    const upstream = "https://computo.oep.org.bo/api/v1/resultados/presidente";
    const url = upstream + (upstream.includes("?") ? "&" : "?") + "t=" + Date.now();
    const r = await fetch(url, { cache: "no-store" });
    if (!r.ok) {
      return res.status(r.status).json({ error: "Upstream error", status: r.status });
    }
    const data = await r.json();

    // Evitar cache del lado del cliente/CDN
    res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
    res.setHeader("Pragma", "no-cache");
    res.setHeader("Expires", "0");

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Proxy failure", detail: String(err) });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Balotaje Dashboard corriendo en http://localhost:${PORT}`);
});
