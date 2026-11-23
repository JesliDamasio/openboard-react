
import { Link } from "react-router";
import Hero from "../components/Hero";
import Vagas from "../components/Vagas";
import News from "../components/News";
import Depoimentos from "../components/Depoimentos";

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

      <News />

      <Depoimentos />
    </>
  );
}

export default HomePage;
