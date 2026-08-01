import "./Contact.css";
import { motion } from "framer-motion";

import {
    FaEnvelope,
    FaGithub,
    FaLinkedin,
    FaWhatsapp,
    FaInstagram
} from "react-icons/fa";


function Contact() {

    return (

        <section className="contact" id="contact">


            <motion.div

                className="contact-title"

                initial={{
                    opacity: 0,
                    y: 50
                }}

                whileInView={{
                    opacity: 1,
                    y: 0
                }}

                transition={{
                    duration: .7
                }}

            >

                <p>
                    Entre em contato
                </p>


                <h2>
                    Vamos conversar
                </h2>


            </motion.div>





            <div className="contact-container">



                <motion.div

                    className="contact-info"

                    initial={{
                        opacity: 0,
                        x: -50
                    }}

                    whileInView={{
                        opacity: 1,
                        x: 0
                    }}

                    transition={{
                        duration: .7
                    }}

                >



                    <h3>
                        Yhon Kender
                    </h3>



                    <p>
                        Desenvolvedor apaixonado por tecnologia.
                        Aberto para projetos, oportunidades e novas ideias.
                    </p>





                    <a
                        className="contact-item"
                        href="mailto:kenderdev6@gmail.com"
                    >

                        <FaEnvelope />

                        <span>
                            Email
                        </span>

                    </a>





                    <a
                        className="contact-item"
                        href="https://wa.me/5568992268617"
                        target="_blank"
                        rel="noreferrer"
                    >

                        <FaWhatsapp />

                        <span>
                            WhatsApp
                        </span>

                    </a>





                    <a
                        className="contact-item"
                        href="https://instagram.com/fox_liter"
                        target="_blank"
                        rel="noreferrer"
                    >

                        <FaInstagram />

                        <span>
                            Instagram
                        </span>

                    </a>





                    <a
                        className="contact-item"
                        href="https://github.com/Foxblack67"
                        target="_blank"
                        rel="noreferrer"
                    >

                        <FaGithub />

                        <span>
                            GitHub
                        </span>

                    </a>





                    <a
                        className="contact-item"
                        href="https://www.linkedin.com/in/yhonkenderdev/"
                        target="_blank"
                        rel="noreferrer"
                    >

                        <FaLinkedin />

                        <span>
                            LinkedIn
                        </span>

                    </a>



                </motion.div>







                <motion.form

                    className="contact-form"

                    initial={{
                        opacity: 0,
                        x: 50
                    }}

                    whileInView={{
                        opacity: 1,
                        x: 0
                    }}

                    transition={{
                        duration: .7
                    }}

                >



                    <input
                        type="text"
                        placeholder="Seu nome"
                    />



                    <input
                        type="email"
                        placeholder="Seu email"
                    />



                    <textarea
                        placeholder="Sua mensagem"
                        rows="5"
                    />



                    <button>
                        Enviar mensagem
                    </button>



                </motion.form>



            </div>


        </section>

    )

}


export default Contact;