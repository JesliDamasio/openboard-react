
import depoimentos from "../data/depoimentos";
import DepoimentoCard from "./DepoimentoCard";

function Depoimentos() {
  return (
    <section className="depoimentos-section">
      <h2>Quem encontrou sua oportunidade</h2>

      <div className="depoimentos-lista">
        {depoimentos.map((depoimento) => (
          <DepoimentoCard
            key={depoimento.id}
            depoimento={depoimento}
          />
        ))}
      </div>
    </section>
  );
}

export default Depoimentos;
