import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";

import PacienteList from "./pages/PacienteList";
import PacienteCreate from "./pages/PacienteCreate";
import PacienteEdit from "./pages/PacienteEdit";

import MedicoList from "./pages/MedicoList";
import MedicoCreate from "./pages/MedicoCreate";
import MedicoEdit from "./pages/MedicoEdit";

import ConsultaList from "./pages/ConsultaList";
import ConsultaCreate from "./pages/ConsultaCreate";
import ConsultaEdit from "./pages/ConsultaEdit";

import "./styles/global.css";

function App() {
  return (
    <BrowserRouter>
      {/** Navbar convertido para usar botões que navegam com useNavigate */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Navigate to="/pacientes" />} />

        {/* PACIENTES */}
        <Route path="/pacientes" element={<PacienteList />} />
        <Route path="/pacientes/create" element={<PacienteCreate />} />
        <Route path="/pacientes/edit/:id" element={<PacienteEdit />} />

        {/* MÉDICOS */}
        <Route path="/medicos" element={<MedicoList />} />
        <Route path="/medicos/create" element={<MedicoCreate />} />
        <Route path="/medicos/edit/:id" element={<MedicoEdit />} />

        {/* CONSULTAS */}
        <Route path="/consultas" element={<ConsultaList />} />
        <Route path="/consultas/create" element={<ConsultaCreate />} />
        <Route path="/consultas/edit/:id" element={<ConsultaEdit />} />
      </Routes>
    </BrowserRouter>
  );
}

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="nav-links">
        <button type="button" onClick={() => navigate('/pacientes')}>Pacientes</button>
        <button type="button" onClick={() => navigate('/pacientes/create')}>Criar Paciente</button>

        <button type="button" onClick={() => navigate('/medicos')}>Médicos</button>
        <button type="button" onClick={() => navigate('/medicos/create')}>Criar Médico</button>

        <button type="button" onClick={() => navigate('/consultas')}>Consultas</button>
        <button type="button" onClick={() => navigate('/consultas/create')}>Criar Consulta</button>
      </div>
    </nav>
  );
}

export default App;