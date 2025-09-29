import { useState } from "react";
import numeroALetras from "../utils/numeroALetras";

export default function Traductor() {
  const [numero, setNumero] = useState("");
  const [texto, setTexto] = useState("");

  const traducir = () => {
    setTexto(numeroALetras(Number(numero)));
  };

  return (
    <div>
      <h1>Traductor de Números</h1>
      <input
        type="number"
        value={numero}
        onChange={(e) => setNumero(e.target.value)}
        placeholder="Número del 1 al 1000"
      />
      <button onClick={traducir}>Traducir</button>
      <h2>{texto}</h2>
    </div>
  );
}
