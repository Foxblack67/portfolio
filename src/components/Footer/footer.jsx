import "./footer.css";

import { FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {

    return (

        <footer className="footer">


            <div className="footer-logo">

                YHON <span>KENDER</span>

            </div>



            <p>

                Desenvolvedor Front-end | Ciência da Computação

            </p>



            <div className="footer-socials">


                <a
                    href="https://github.com/Foxblack67"
                    target="_blank"
                    rel="noreferrer"
                >

                    <FaGithub />

                </a>



                <a
                    href="https://www.linkedin.com/in/yhonkenderdev/"
                    target="_blank"
                    rel="noreferrer"
                >

                    <FaLinkedin />

                </a>


            </div>



            <div className="footer-line"></div>



            <small>

                © {new Date().getFullYear()} Yhon Kender. Todos os direitos reservados.

            </small>


        </footer>

    )

}


export default Footer;