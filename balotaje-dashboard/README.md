# Dashboard Balotaje Bolivia 2025 (en vivo)

Panel web tipo **Infografía electoral** con actualización minuto a minuto,
conectado al endpoint oficial del OEP y protegido contra CORS mediante
un **proxy de servidor**.

## 🚀 Demo local rápida

```bash
# Requisitos: Node.js 18 o superior
npm ci
npm run dev
# abre http://localhost:5173
```

## 🧱 Estructura
```
.
├─ public/
│  └─ index.html          # UI (responsive) + JS
├─ server.js              # servidor Express + proxy al OEP
├─ package.json           # scripts y dependencias
├─ .env.example           # variables opcionales (PORT)
├─ Dockerfile             # contenedor listo para producción
└─ README.md
```

## 🔌 Endpoint origen
Se usa el endpoint oficial:
```
https://computo.oep.org.bo/api/v1/resultados/presidente
```
Para evitar CORS en el navegador, el servidor crea la ruta proxy:
```
/api/resultados/presidente
```
El frontend consulta **al mismo host** (tu servidor), por lo que no hay
bloqueos CORS.

## 🛠️ Scripts
- `npm run dev`  → arranca el servidor en modo desarrollo (puerto 5173).
- `npm start`    → arranca en modo producción (puerto 8080 por defecto).

Cambia el puerto con `PORT=xxxx` en el entorno o en `.env`.

## 🐳 Docker
```bash
docker build -t balotaje-dashboard .
docker run -p 8080:8080 --name balotaje balotaje-dashboard
# abre http://localhost:8080
```

## 📦 Deploy en GitHub + Render / Railway / Fly.io / VPS
1. Subí este repositorio a GitHub.
2. En tu plataforma, seleccioná runtime **Node 18+** y comando `npm start`.
3. Definí la variable de entorno `PORT` si la plataforma lo requiere.

## ✏️ Notas
- El adaptador de datos intenta acomodar cambios menores del esquema JSON.
- Si el OEP modifica radicalmente el formato, abrí un issue y lo ajustamos.
- El UI muestra el **Top 2** por porcentaje; podés ampliarlo si querés.

---
© 2025 IA El Tribuno — Uso editorial.
