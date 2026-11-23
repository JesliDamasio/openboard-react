
import { useEffect, useState } from "react";
import { buscarVagas } from "../services/vagasService";
import VagaCard from "./VagaCard";

function Vagas() {
  const [vagas, setVagas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const [busca, setBusca] = useState("");
  const [tipo, setTipo] = useState("");
  const [area, setArea] = useState("");

  useEffect(() => {
    async function carregarVagas() {
      try {
        const dados = await buscarVagas();

        const vagasSalvas = JSON.parse(
            localStorage.getItem("vagasPublicadas") || "[]"
        );

  setVagas([...vagasSalvas, ...dados]);
      } catch (error) {
        setErro(error.message);
      } finally {
        setCarregando(false);
      }
    }

    carregarVagas();
  }, []);

  const vagasFiltradas = vagas.filter((vaga) => {
    const correspondeBusca = vaga.cargo
      .toLowerCase()
      .includes(busca.toLowerCase());

    const correspondeTipo = tipo === "" || vaga.tipo === tipo;

    const correspondeArea = area === "" || vaga.area === area;

    return correspondeBusca && correspondeTipo && correspondeArea;
  });

  useEffect(() => {
    document.title = `${vagasFiltradas.length} vagas | OpenBoard`;
  }, [vagasFiltradas.length]);

  function limparFiltros() {
    setBusca("");
    setTipo("");
    setArea("");
  }

  if (carregando) {
    return <p>Carregando vagas...</p>;
  }

  if (erro) {
    return <p>{erro}</p>;
  }

  return (
    <section className="vagas-section">
      <h2>Vagas disponíveis</h2>

      <div className="filtros">
        <input
          type="text"
          placeholder="Buscar cargo..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />

        <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
          <option value="">Todos os tipos</option>
          <option value="Efetivo">Efetivo</option>
          <option value="Estágio">Estágio</option>
          <option value="Temporário">Temporário</option>
        </select>

        <select value={area} onChange={(e) => setArea(e.target.value)}>
          <option value="">Todas as áreas</option>
          <option value="Engenharia">Engenharia</option>
          <option value="Design">Design</option>
          <option value="Gestão">Gestão</option>
        </select>

        <button type="button" onClick={limparFiltros}>
          Limpar filtros
        </button>
      </div>

      <p className="resultado-contador">
        {vagasFiltradas.length} vagas encontradas
      </p>

      <div className="vagas-lista">
        {vagasFiltradas.length > 0 ? (
          vagasFiltradas.map((vaga) => (
            <VagaCard key={vaga.id} vaga={vaga} />
          ))
        ) : (
          <p>Nenhuma vaga encontrada com esses filtros.</p>
        )}
      </div>
    </section>
  );
}

export default Vagas;
