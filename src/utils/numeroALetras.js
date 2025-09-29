// src/utils/numeroALetras.js

function numeroALetras(num) {
  if (num < 1 || num > 1000) return "Número fuera de rango (1-1000)";

  const unidades = [
    "",
    "uno",
    "dos",
    "tres",
    "cuatro",
    "cinco",
    "seis",
    "siete",
    "ocho",
    "nueve",
  ];

  const especiales = [
    "diez",
    "once",
    "doce",
    "trece",
    "catorce",
    "quince",
    "dieciséis",
    "diecisiete",
    "dieciocho",
    "diecinueve",
  ];

  const decenas = [
    "",
    "diez",
    "veinte",
    "treinta",
    "cuarenta",
    "cincuenta",
    "sesenta",
    "setenta",
    "ochenta",
    "noventa",
  ];

  const centenas = [
    "",
    "cien",
    "doscientos",
    "trescientos",
    "cuatrocientos",
    "quinientos",
    "seiscientos",
    "setecientos",
    "ochocientos",
    "novecientos",
  ];

  // Caso especial: 1000
  if (num === 1000) return "mil";

  let letras = "";

  // Centenas
  if (num >= 100) {
    const c = Math.floor(num / 100);
    if (num === 100) return "cien"; // caso exacto
    letras += centenas[c] + " ";
    num = num % 100;
  }

  // Decenas y especiales
  if (num >= 20) {
    const d = Math.floor(num / 10);
    letras += decenas[d];
    const u = num % 10;
    if (u > 0) letras += " y " + unidades[u];
  } else if (num >= 10) {
    letras += especiales[num - 10];
  } else if (num > 0) {
    letras += unidades[num];
  }

  return letras.trim();
}

export default numeroALetras;
