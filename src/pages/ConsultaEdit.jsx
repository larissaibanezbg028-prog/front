import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/form.css";

function ConsultaEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState("");
  const [hora, setHora] = useState("");
  const [paciente, setPaciente] = useState("");
  const [medico, setMedico] = useState("");

  const [pacientes, setPacientes] = useState([]);
  const [medicos, setMedicos] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const consultaRes = await api.get("/consultas");
        const consulta = consultaRes.data.find((c) => c._id === id);

        if (consulta) {
          setData(consulta.data);
          setHora(consulta.hora);
          setPaciente(consulta.paciente?._id || "");
          setMedico(consulta.medico?._id || "");
        }

        const p = await api.get("/pacientes");
        const m = await api.get("/medicos");

        setPacientes(p.data || []);
        setMedicos(m.data || []);
      } catch (error) {
        console.error(error);
      }
    };

    load();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/consultas/${id}`, {
        data,
        hora,
        paciente,
        medico
      });

      alert("Consulta atualizada!");
      navigate("/consultas");
    } catch (error) {
      console.error(error);
      alert("Erro ao atualizar consulta");
    }
  };

  return (
    <div className="create-container">
      <h2>Editar Consulta</h2>

      <form className="create-form" onSubmit={handleSubmit}>
        <input
          placeholder="Data"
          value={data}
          onChange={(e) => setData(e.target.value)}
        />

        <input
          placeholder="Hora"
          value={hora}
          onChange={(e) => setHora(e.target.value)}
        />

        <select value={paciente} onChange={(e) => setPaciente(e.target.value)}>
          <option>Paciente</option>
          {pacientes.map((p) => (
            <option key={p._id} value={p._id}>
              {p.nome}
            </option>
          ))}
        </select>

        <select value={medico} onChange={(e) => setMedico(e.target.value)}>
          <option>Médico</option>
          {medicos.map((m) => (
            <option key={m._id} value={m._id}>
              {m.nome}
            </option>
          ))}
        </select>

        <button type="submit">Salvar</button>
      </form>
    </div>
  );
}

export default ConsultaEdit;