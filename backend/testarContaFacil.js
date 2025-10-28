import { calcularContaFacilPrev } from "./calculos/contaFacilPrev.js";

const parcelas = [
  { data: "11/2019", valor: 898.20, corrMonetaria: 1.173563, jurosPct: 0.0, selicPct: 45.11 },
  { data: "12/2019", valor: 998.00, corrMonetaria: 1.167260, jurosPct: 0.0, selicPct: 45.11 },
  { data: "12/2019 (13º)", valor: 166.33, corrMonetaria: 1.167260, jurosPct: 0.0, selicPct: 45.11 }
];

const resultado = calcularContaFacilPrev(parcelas);
console.table(resultado.resultados);
console.log("Total Geral R$: " + resultado.totalGeral);
