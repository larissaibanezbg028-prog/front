import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/form.css";

function MedicoEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [especialidade, setEspecialidade] = useState("");
  const [crm, setCrm] = useState("");
  const [telefone, setTelefone] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get("/medicos");
        const medico = res.data.find((m) => m._id === id);

        if (medico) {
          setNome(medico.nome);
          setEspecialidade(medico.especialidade);
          setCrm(medico.crm);
          setTelefone(medico.telefone);
        }
      } catch (error) {
        console.error(error);
      }
    };

    load();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/medicos/${id}`, {
        nome,
        especialidade,
        crm,
        telefone
      });

      alert("Médico atualizado!");
      navigate("/medicos");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="create-container">
      <h2>Editar Médico</h2>

      <form className="create-form" onSubmit={handleSubmit}>
        <input value={nome} onChange={(e) => setNome(e.target.value)} />
        <input value={especialidade} onChange={(e) => setEspecialidade(e.target.value)} />
        <input value={crm} onChange={(e) => setCrm(e.target.value)} />
        <input value={telefone} onChange={(e) => setTelefone(e.target.value)} />

        <button type="submit">Salvar</button>
      </form>
    </div>
  );
}

export default MedicoEdit;