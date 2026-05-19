import { useState } from "react";
import api from "../services/api";
import "../styles/form.css";

function PacienteCreate() {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [cpf, setCpf] = useState("");
  const [telefone, setTelefone] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/pacientes", {
        nome,
        idade,
        cpf,
        telefone
      });

      alert("Paciente criado com sucesso!");

      setNome("");
      setIdade("");
      setCpf("");
      setTelefone("");
    } catch (error) {
      console.error(error);
      alert("Erro ao criar paciente");
    }
  };

  return (
    <div className="create-container">
      <h2>Criar Paciente</h2>

      <form className="create-form" onSubmit={handleSubmit}>
        <input placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} />
        <input placeholder="Idade" value={idade} onChange={(e) => setIdade(e.target.value)} />
        <input placeholder="CPF" value={cpf} onChange={(e) => setCpf(e.target.value)} />
        <input placeholder="Telefone" value={telefone} onChange={(e) => setTelefone(e.target.value)} />

        <button type="submit">Criar</button>
      </form>
    </div>
  );
}

export default PacienteCreate;