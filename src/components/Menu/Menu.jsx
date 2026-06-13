import "./Menu.css"
import { menu } from "../../data/menu"

function Menu(){
    return(

        <section
        id="menu"
        className="menu"
        >

            <h2>
                Nosso Cardápio
            </h2>

            <div className="cards">
                {menu.map((lanche) => (
                    <div 
                    key={lanche.id}
                    className="card"
                    >

                        <h3>
                            {lanche.nome}
                        </h3>

                        <p>
                            {lanche.ingredientes}
                        </p>

                        <span>
                            R$ {lanche.preco},00
                        </span>

                         <a
              className="pedido-btn"
              href={`https://wa.me//55999999999?text=Olá! Gostaria de pedir um ${lanche.nome}`}
              target="_blank"
              rel="noreferrer"
            >
              Pedir Agora
            </a>

                    </div>

                ))}

            </div>

        </section>
    )
}

export default Menu;