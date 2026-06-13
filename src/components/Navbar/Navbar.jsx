import "./Navbar.css"

function Navbar(){
    return(
        <header className="navbar">
            <h2 className="logo">
                🍔 Lebrão Lanches
            </h2>

            <nav>
                <a href="#inicio">Início</a>

                 <a href="#menu">
                  Cardápio
                 </a>

                  <a href="#contato">
                   Contato
                     </a>
            </nav>

        </header>
    )
}

export default Navbar;