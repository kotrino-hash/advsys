import express from "express";
import cors from "cors";
import { calcularContaFacilPrev } from "./calculos/contaFacilPrev.js";

const app = express();
app.use(cors());
app.use(express.json());

// rota para cálculo
app.post("/contaFacil", (req, res) => {
  try {
    const { parcelas } = req.body;
    if (!Array.isArray(parcelas)) {
      return res.status(400).json({ erro: "Envie { parcelas: [...] }" });
    }
    const resultado = calcularContaFacilPrev(parcelas);
    res.json(resultado);
  } catch (e) {
    console.error(e);
    res.status(500).json({ erro: "Falha ao processar cálculo." });
  }
});

app.listen(3000, () => console.log("✅ Servidor rodando em http://localhost:3000"));
