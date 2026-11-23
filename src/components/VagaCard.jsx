
import { Link } from "react-router";

function VagaCard({ vaga }) {
  return (
    <article className="vaga-card">
      <div className="vaga-info">
        <span className="vaga-empresa">{vaga.empresa}</span>

        <h3>{vaga.cargo}</h3>

        <p className="vaga-salario">{vaga.salario}</p>

        <div className="vaga-tags">
          <span>{vaga.modelo}</span>
          <span>{vaga.tipo}</span>
          <span>{vaga.area}</span>
        </div>
      </div>

      <div className="vaga-footer">
        <small>Publicada {vaga.publicada}</small>

        <Link to={`/vagas/${vaga.id}`} className="btn">
          Ver vaga
        </Link>
      </div>
    </article>
  );
}

export default VagaCard;
