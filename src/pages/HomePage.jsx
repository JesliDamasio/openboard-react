
import { Link } from "react-router";
import Hero from "../components/Hero";
import Vagas from "../components/Vagas";

function HomePage() {
  return (
    <>
      <Hero
        titulo="As melhores vagas em startups de tecnologia"
        subtitulo="Encontre oportunidades reais em empresas curadas. Sem cadastro, sem barreiras."
      >
        <Link to="/publicar" className="btn">
          Publicar vaga
        </Link>
      </Hero>

      <Vagas />
    </>
  );
}

export default HomePage;
