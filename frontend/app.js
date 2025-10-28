document.getElementById("btnExemplo").addEventListener("click", async () => {
  const parcelas = [
    { data: "11/2019", valor: 898.20, corrMonetaria: 1.173563, jurosPct: 0.0, selicPct: 45.11 },
    { data: "12/2019", valor: 998.00, corrMonetaria: 1.167260, jurosPct: 0.0, selicPct: 45.11 },
    { data: "12/2019 (13º)", valor: 166.33, corrMonetaria: 1.167260, jurosPct: 0.0, selicPct: 45.11 }
  ];

  const resp = await fetch("http://localhost:3000/contaFacil", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ parcelas })
  });

  const dados = await resp.json();
  document.getElementById("saida").textContent = JSON.stringify(dados, null, 2);
});
