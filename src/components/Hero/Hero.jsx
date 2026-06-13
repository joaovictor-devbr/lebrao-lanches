import "./Hero.css";

function Hero() {
  return (
    <section
      id="inicio"
      className="hero"
    >
      <div className="overlay">

      

        <h1>
          O Hambúrguer Mais Brabo da Cidade
        </h1>

        <p>
          Ingredientes selecionados, sabor incomparável
          e aquele lanche que faz você voltar.
        </p>

        <div className="buttons">

          <a
            href="#menu"
            className="btn"
          >
            Ver Cardápio
          </a>

          <a
            href="https://wa.me//55999999999"
            className="btn-whatsapp"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>

        </div>

      </div>
    </section>
  );
}

export default Hero;