
import { useState } from "react";
import { Link } from "react-router";
import VagaCard from "../components/VagaCard";

function CadastroPage() {
  const [formulario, setFormulario] = useState({
    empresa: "",
    cargo: "",
    salario: "",
    modelo: "",
    tipo: "",
    area: "",
    descricao: ""
  });

  const [erro, setErro] = useState("");
  const [vagaCadastrada, setVagaCadastrada] = useState(null);

  function atualizarCampo(e) {
    const { name, value } = e.target;

    setFormulario((anterior) => ({
      ...anterior,
      [name]: value
    }));
  }

  function cadastrarVaga(e) {
    e.preventDefault();

    const camposVazios = Object.values(formulario).some(
      (valor) => valor.trim() === ""
    );

    if (camposVazios) {
      setErro("Preencha todos os campos obrigatórios.");
      return;
    }

    const novaVaga = {
      id: Date.now(),
      ...formulario,
      publicada: "agora"
    };

    const vagasSalvas = JSON.parse(
      localStorage.getItem("vagasPublicadas") || "[]"
    );

    const novasVagas = [...vagasSalvas, novaVaga];

    localStorage.setItem(
      "vagasPublicadas",
      JSON.stringify(novasVagas)
    );

    setErro("");
    setVagaCadastrada(novaVaga);
  }

  if (vagaCadastrada) {
    return (
      <section className="cadastro-section">
        <h1>Vaga publicada com sucesso!</h1>

        <p>Sua oportunidade já foi cadastrada no OpenBoard.</p>

        <VagaCard vaga={vagaCadastrada} />

        <Link to="/" className="btn">
          Voltar para o início
        </Link>
      </section>
    );
  }

  return (
    <section className="cadastro-section">
      <h1>Publicar uma vaga</h1>

      <p>Preencha os dados da oportunidade abaixo.</p>

      <form className="cadastro-form" onSubmit={cadastrarVaga}>
        <label htmlFor="empresa">Nome da empresa</label>
        <input
          id="empresa"
          name="empresa"
          value={formulario.empresa}
          onChange={atualizarCampo}
          required
        />

        <label htmlFor="cargo">Cargo</label>
        <input
          id="cargo"
          name="cargo"
          value={formulario.cargo}
          onChange={atualizarCampo}
          required
        />

        <label htmlFor="salario">Salário</label>
        <input
          id="salario"
          name="salario"
          value={formulario.salario}
          onChange={atualizarCampo}
          required
        />

        <label htmlFor="modelo">Modelo de trabalho</label>
        <select
          id="modelo"
          name="modelo"
          value={formulario.modelo}
          onChange={atualizarCampo}
          required
        >
          <option value="">Selecione</option>
          <option value="Remoto">Remoto</option>
          <option value="Híbrido">Híbrido</option>
          <option value="Presencial">Presencial</option>
        </select>

        <label htmlFor="tipo">Tipo de contratação</label>
        <select
          id="tipo"
          name="tipo"
          value={formulario.tipo}
          onChange={atualizarCampo}
          required
        >
          <option value="">Selecione</option>
          <option value="Efetivo">Efetivo</option>
          <option value="Estágio">Estágio</option>
          <option value="Temporário">Temporário</option>
        </select>

        <label htmlFor="area">Área profissional</label>
        <select
          id="area"
          name="area"
          value={formulario.area}
          onChange={atualizarCampo}
          required
        >
          <option value="">Selecione</option>
          <option value="Engenharia">Engenharia</option>
          <option value="Design">Design</option>
          <option value="Gestão">Gestão</option>
        </select>

        <label htmlFor="descricao">Descrição da vaga</label>
        <textarea
          id="descricao"
          name="descricao"
          value={formulario.descricao}
          onChange={atualizarCampo}
          required
          rows={6}
        />

        {erro && <p className="cadastro-erro">{erro}</p>}

        <button type="submit" className="btn">
          Publicar vaga
        </button>
      </form>
    </section>
  );
}

export default CadastroPage;
