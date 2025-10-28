// Calcula parcelas no formato do Conta Fácil Prev
export function calcularContaFacilPrev(parcelas) {
  const resultados = parcelas.map(p => {
    const A = parseFloat(p.valor);
    const B = parseFloat(p.corrMonetaria);
    const D = parseFloat(p.jurosPct) / 100;
    const F = parseFloat(p.selicPct) / 100;

    const C = A * B;          // Principal corrigido
    const E = C * D;          // Juros
    const G = (C + E) * F;    // SELIC
    const H = C + E + G;      // Total final

    return {
      data: p.data,
      valor: A.toFixed(2),
      coef: B.toFixed(6),
      principal: C.toFixed(2),
      juros: E.toFixed(2),
      selic: G.toFixed(2),
      total: H.toFixed(2)
    };
  });

  const totalGeral = resultados.reduce((acc, r) => acc + parseFloat(r.total), 0);
  return { resultados, totalGeral: totalGeral.toFixed(2) };
}
