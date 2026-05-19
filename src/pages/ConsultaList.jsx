import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
import "../styles/list.css";

function ConsultaList() {
  const [consultas, setConsultas] = useState([]);

  const fetchConsultas = async () => {
    try {
      const response = await api.get("/consultas");
      setConsultas(response.data || []);
    } catch (error) {
      console.error("Erro ao buscar consultas:", error);
    }
  };

  useEffect(() => {
    fetchConsultas();
  }, []);

  const deleteConsulta = async (id) => {
    const confirmDelete = window.confirm("Tem certeza que deseja excluir esta consulta?");
    if (!confirmDelete) return;

    try {
      await api.delete(`/consultas/${id}`);
      fetchConsultas();
      alert("Consulta excluída com sucesso!");
    } catch (error) {
      console.error(error);
      alert("Erro ao excluir consulta");
    }
  };

  return (
    <div className="container">
      <h1>Lista de Consultas</h1>

      {consultas.length === 0 && <p>Nenhuma consulta cadastrada.</p>}

      {consultas.map((c) => (
        <div className="card" key={c._id}>
          <div>
            <p><strong>Data:</strong> {c.data}</p>
            <p><strong>Hora:</strong> {c.hora}</p>

            <p>
              <strong>Paciente:</strong> {c.paciente?.nome}
            </p>

            <p>
              <strong>Médico:</strong> {c.medico?.nome}
            </p>
          </div>

          <div className="actions">
            <Link to={`/consultas/edit/${c._id}`}>
              <button className="edit-btn">Editar</button>
            </Link>

            <button
              className="delete-btn"
              onClick={() => deleteConsulta(c._id)}
            >
              Excluir
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ConsultaList;