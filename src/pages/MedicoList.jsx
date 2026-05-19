import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
import "../styles/list.css";

function MedicoList() {
  const [medicos, setMedicos] = useState([]);

  useEffect(() => {
    const fetchMedicos = async () => {
      try {
        const response = await api.get("/medicos");
        setMedicos(response.data || []);
      } catch (error) {
        console.error("Erro ao buscar médicos:", error);
      }
    };

    fetchMedicos();
  }, []);

  const deleteMedico = async (id) => {
    const confirmDelete = window.confirm("Tem certeza que deseja excluir este médico?");
    if (!confirmDelete) return;

    try {
      await api.delete(`/medicos/${id}`);
      const response = await api.get("/medicos");
      setMedicos(response.data || []);
      alert("Médico excluído com sucesso!");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container">
      <h1>Médicos</h1>

      {medicos.length === 0 && <p>Nenhum médico cadastrado.</p>}

      {medicos.map((m) => (
        <div className="card" key={m._id}>
          <div>
            <strong>{m.nome}</strong>
            <p>{m.especialidade}</p>
            <p>{m.crm}</p>
            <p>{m.telefone}</p>
          </div>

          <div className="actions">
            <Link to={`/medicos/edit/${m._id}`}>
              <button className="edit-btn">Editar</button>
            </Link>

            <button
              className="delete-btn"
              onClick={() => deleteMedico(m._id)}
            >
              Excluir
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default MedicoList;