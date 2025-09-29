import { useState } from "react";

export default function Multiplicar() {
  const [numero, setNumero] = useState("");
  const [tabla, setTabla] = useState([]);

  const generarTabla = () => {
    const nuevaTabla = [];
    for (let i = 1; i <= 13; i++) {
      nuevaTabla.push(`${numero} x ${i} = ${numero * i}`);
    }
    setTabla(nuevaTabla);
  };

  return (
    <div>
      <h1>Tabla de Multiplicar</h1>
      <input
        type="number"
        value={numero}
        onChange={(e) => setNumero(e.target.value)}
      />
      <button onClick={generarTabla}>Generar</button>
      <ul>
        {tabla.map((linea, idx) => (
          <li key={idx}>{linea}</li>
        ))}
      </ul>
    </div>
  );
}
