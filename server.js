
const express = require("express");
const axios = require("axios");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

app.post("/api/download", async (req, res) => {
  try {
    const { url } = req.body;

    if (!url || !/tiktok\.com/i.test(url)) {
      return res.status(400).json({ error: "Enlace de TikTok inválido." });
    }

    const response = await axios.get(
      "https://back.asitha.top/api/tiktok/download",
      {
        params: { url },
        headers: {
          Authorization: `Bearer ${process.env.ASITHA_API_KEY}`
        },
        timeout: 30000
      }
    );

    res.json({ data: response.data });
  } catch (error) {
    console.error("Error de Asitha:", error.response?.data || error.message);
    res.status(502).json({ error: "No se pudo obtener el video. Inténtalo nuevamente." });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`TikSave funcionando en el puerto ${PORT}`);
});
