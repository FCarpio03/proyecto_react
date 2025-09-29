import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Sumadora from "./pages/Sumadora";
import Traductor from "./pages/Traductor";
import Multiplicar from "./pages/Multiplicar";
import Experiencia from "./pages/Experiencia";

function App() {
  return (
    <Router>
      <div style={{ display: "flex" }}>
        {/* Menú */}
        <nav style={{ width: "200px", padding: "20px", background: "#f0f0f0" }}>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/sumadora">Sumadora</Link></li>
            <li><Link to="/traductor">Traductor</Link></li>
            <li><Link to="/multiplicar">Tabla de Multiplicar</Link></li>
            <li><Link to="/experiencia">Experiencia</Link></li>
          </ul>
        </nav>

        {/* Contenido */}
        <div style={{ marginLeft: "20px", padding: "20px", flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sumadora" element={<Sumadora />} />
            <Route path="/traductor" element={<Traductor />} />
            <Route path="/multiplicar" element={<Multiplicar />} />
            <Route path="/experiencia" element={<Experiencia />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
