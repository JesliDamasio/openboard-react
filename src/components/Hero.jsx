
function Hero({ titulo, subtitulo, children }) {
  return (
    <section className="hero">
      <div className="hero-container">
        <h1>{titulo}</h1>
        <p>{subtitulo}</p>

        {children}
      </div>
    </section>
  );
}

export default Hero;
