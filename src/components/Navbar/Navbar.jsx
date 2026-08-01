import "./Navbar.css";


function Navbar() {


    return (

        <nav className="navbar">


            <div className="logo">

                YHON <span>KENDER</span>

            </div>



            <ul className="nav-links">


                <li>
                    <a href="#about">
                        Sobre
                    </a>
                </li>


                <li>
                    <a href="#skills">
                        Skills
                    </a>
                </li>


                <li>
                    <a href="#projects">
                        Projetos
                    </a>
                </li>


                <li>
                    <a href="#contact">
                        Contato
                    </a>
                </li>


                <li>
                    <a
                        href="#contact"
                        className="contact-btn">

                        Vamos conversar

                    </a>
                </li>


            </ul>


        </nav>

    )

}


export default Navbar;