import "./Contact.css"

function Contact(){
    return(
        <section
        id="contato"
        className="contact"
        >

             <h2>Contato</h2>

      <p>
        📍Rua A, Centro 
      </p>

      <p>
        📞 (99) 9999-9999
      </p>

      <p>
        Instagram: @j.victorlz
      </p>

      <a
        href="https://wa.me/55999999999"
        target="_blank"
        rel="noreferrer"
      >
        Fazer Pedido
      </a>

        </section>
    )
}

export default Contact;