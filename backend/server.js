const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

function esPrimo(n) {
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

app.post("/api/verificar", (req, res) => {
  const { numero } = req.body;
  const resultado = esPrimo(numero);
  res.json({ numero, esPrimo: resultado });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Servidor backend en http://localhost:${PORT}`));