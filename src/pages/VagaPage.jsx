
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { buscarVaga } from "../services/vagasService";

function VagaPage() {
  const { id } = useParams();

  const [vaga, setVaga] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarVaga() {
      try {
        const dados = await buscarVaga(id);

        if (!dados) {
          setErro("Vaga não encontrada.");
        } else {
          setVaga(dados);
        }
      } catch (error) {
        setErro(error.message);
      } finally {
        setCarregando(false);
      }
    }

    carregarVaga();
  }, [id]);

  useEffect(() => {
    if (vaga) {
      document.title = `${vaga.cargo} | OpenBoard`;
    } else {
      document.title = "Detalhes da vaga | OpenBoard";
    }
  }, [vaga]);

  if (carregando) {
    return <p>Carregando detalhes da vaga...</p>;
  }

  if (erro) {
    return (
      <section className="detalhe-vaga">
        <h2>{erro}</h2>
        <Link to="/">Voltar para as vagas</Link>
      </section>
    );
  }

  return (
    <section className="detalhe-vaga">
      <Link to="/" className="voltar-link">
        ← Voltar para as vagas
      </Link>

      <div className="detalhe-card">
        <span className="vaga-empresa">{vaga.empresa}</span>

        <h1>{vaga.cargo}</h1>

        <p className="detalhe-salario">{vaga.salario}</p>

        <div className="vaga-tags">
          <span>{vaga.modelo}</span>
          <span>{vaga.tipo}</span>
          <span>{vaga.area}</span>
        </div>

        <div className="detalhe-descricao">
          <h2>Sobre a oportunidade</h2>
          <p>{vaga.descricao}</p>
        </div>

        <small>Publicada {vaga.publicada}</small>
      </div>
    </section>
  );
}

export default VagaPage;
