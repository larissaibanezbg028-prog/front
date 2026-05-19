import { useState } from "react";
import api from "../services/api";
import "../styles/form.css";

function MedicoCreate() {
  const [nome, setNome] = useState("");
  const [especialidade, setEspecialidade] = useState("");
  const [crm, setCrm] = useState("");
  const [telefone, setTelefone] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/medicos", {
        nome,
        especialidade,
        crm,
        telefone
      });

      alert("Médico criado com sucesso!");

      setNome("");
      setEspecialidade("");
      setCrm("");
      setTelefone("");
    } catch (error) {
      console.error(error);
      alert("Erro ao criar médico");
    }
  };

  return (
    <div className="create-container">
      <h2>Criar Médico</h2>

      <form className="create-form" onSubmit={handleSubmit}>
        <input placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} />
        <input placeholder="Especialidade" value={especialidade} onChange={(e) => setEspecialidade(e.target.value)} />
        <input placeholder="CRM" value={crm} onChange={(e) => setCrm(e.target.value)} />
        <input placeholder="Telefone" value={telefone} onChange={(e) => setTelefone(e.target.value)} />

        <button type="submit">Criar</button>
      </form>
    </div>
  );
}

export default MedicoCreate;