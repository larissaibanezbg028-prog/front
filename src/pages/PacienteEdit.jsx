import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/form.css";

function PacienteEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [cpf, setCpf] = useState("");
  const [telefone, setTelefone] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get("/pacientes");
        const paciente = res.data.find((p) => p._id === id);

        if (paciente) {
          setNome(paciente.nome);
          setIdade(paciente.idade);
          setCpf(paciente.cpf);
          setTelefone(paciente.telefone);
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
      await api.put(`/pacientes/${id}`, {
        nome,
        idade,
        cpf,
        telefone
      });

      alert("Paciente atualizado!");
      navigate("/pacientes");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="create-container">
      <h2>Editar Paciente</h2>

      <form className="create-form" onSubmit={handleSubmit}>
        <input value={nome} onChange={(e) => setNome(e.target.value)} />
        <input value={idade} onChange={(e) => setIdade(e.target.value)} />
        <input value={cpf} onChange={(e) => setCpf(e.target.value)} />
        <input value={telefone} onChange={(e) => setTelefone(e.target.value)} />

        <button type="submit">Salvar</button>
      </form>
    </div>
  );
}

export default PacienteEdit;