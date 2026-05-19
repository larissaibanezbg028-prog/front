import { useState, useEffect } from "react";
import api from "../services/api";
import "../styles/form.css";

function ConsultaCreate() {
  const [data, setData] = useState("");
  const [hora, setHora] = useState("");
  const [paciente, setPaciente] = useState("");
  const [medico, setMedico] = useState("");

  const [pacientes, setPacientes] = useState([]);
  const [medicos, setMedicos] = useState([]);

  useEffect(() => {
    const load = async () => {
      const p = await api.get("/pacientes");
      const m = await api.get("/medicos");

      setPacientes(p.data || []);
      setMedicos(m.data || []);
    };

    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/consultas", {
        data,
        hora,
        paciente,
        medico
      });

      alert("Consulta criada!");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="create-container">
      <h2>Criar Consulta</h2>

      <form className="create-form" onSubmit={handleSubmit}>
        <input placeholder="Data" onChange={(e) => setData(e.target.value)} />
        <input placeholder="Hora" onChange={(e) => setHora(e.target.value)} />

        <select onChange={(e) => setPaciente(e.target.value)}>
          <option>Paciente</option>
          {pacientes.map((p) => (
            <option key={p._id} value={p._id}>
              {p.nome}
            </option>
          ))}
        </select>

        <select onChange={(e) => setMedico(e.target.value)}>
          <option>Médico</option>
          {medicos.map((m) => (
            <option key={m._id} value={m._id}>
              {m.nome}
            </option>
          ))}
        </select>

        <button type="submit">Criar</button>
      </form>
    </div>
  );
}

export default ConsultaCreate;