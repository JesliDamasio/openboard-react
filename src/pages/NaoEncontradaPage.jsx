
import { Link } from "react-router";

function NaoEncontradaPage() {
  return (
    <section className="pagina-404">
      <h1>404</h1>
      <h2>Página não encontrada</h2>
      <p>
        Ops! Parece que essa oportunidade não existe
        ou foi removida.
      </p>

      <Link to="/" className="btn">
        Voltar para o início
      </Link>
    </section>
  );
}

export default NaoEncontradaPage;
