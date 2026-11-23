
function DepoimentoCard({ depoimento }) {
  return (
    <article className="depoimento-card">
      <p>"{depoimento.texto}"</p>

      <div className="depoimento-autor">
        <strong>{depoimento.nome}</strong>
        <span>{depoimento.cargo}</span>
      </div>
    </article>
  );
}

export default DepoimentoCard;
