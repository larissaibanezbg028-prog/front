import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
import "../styles/list.css";

function PacienteList() {
  const [pacientes, setPacientes] = useState([]);

  useEffect(() => {
    const fetchPacientes = async () => {
      try {
        const response = await api.get("/pacientes");
        setPacientes(response.data || []);
      } catch (error) {
        console.error("Erro ao buscar pacientes:", error);
      }
    };

    fetchPacientes();
  }, []);

  const deletePaciente = async (id) => {
    const confirmDelete = window.confirm("Tem certeza que deseja excluir este paciente?");
    if (!confirmDelete) return;

    try {
      await api.delete(`/pacientes/${id}`);
      const response = await api.get("/pacientes");
      setPacientes(response.data || []);
      alert("Paciente excluído com sucesso!");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container">
      <h1>Pacientes</h1>

      {pacientes.length === 0 && <p>Nenhum paciente cadastrado.</p>}

      {pacientes.map((p) => (
        <div className="card" key={p._id}>
          <div>
            <strong>{p.nome}</strong>
            <p>{p.idade}</p>
            <p>{p.cpf}</p>
            <p>{p.telefone}</p>
          </div>

          <div className="actions">
            <Link to={`/pacientes/edit/${p._id}`}>
              <button className="edit-btn">Editar</button>
            </Link>

            <button
              className="delete-btn"
              onClick={() => deletePaciente(p._id)}
            >
              Excluir
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default PacienteList;