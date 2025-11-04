const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors()); // permite peticiones desde cualquier origen

// Ruta para consultar info de un jugador
app.get("/player/:tag", async (req, res) => {
  const playerTag = encodeURIComponent("#" + req.params.tag);
  try {
    const response = await axios.get(
      `https://api.clashroyale.com/v1/players/${playerTag}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.CR_API_TOKEN}`,
        },
      }
    );
    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      message: error.message,
      details: error.response?.data || null,
    });
  }
});

app.get("/", (req, res) => {
  res.send("Clash Royale API Proxy está funcionando");
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
