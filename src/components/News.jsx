
import { useState } from "react";
import Hero from "./Hero";

function News() {
  const [email, setEmail] = useState("");
  const [inscrito, setInscrito] = useState(false);
  const [erro, setErro] = useState("");

  function cadastrarEmail(e) {
    e.preventDefault();

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!emailValido) {
      setErro("Digite um e-mail válido.");
      return;
    }

    setErro("");
    setInscrito(true);
  }

  return (
    <Hero
      titulo="Receba novas oportunidades"
      subtitulo="Cadastre seu e-mail e fique por dentro das novidades."
    >
      {inscrito ? (
        <p className="newsletter-sucesso">
          Inscrição realizada com sucesso para {email}!
        </p>
      ) : (
        <form className="newsletter-form" onSubmit={cadastrarEmail}>
          <input
            type="email"
            placeholder="Seu melhor e-mail"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErro("");
            }}
          />

          <button type="submit" className="btn">
            Inscrever-se
          </button>

          {erro && <p className="newsletter-erro">{erro}</p>}
        </form>
      )}
    </Hero>
  );
}

export default News;
