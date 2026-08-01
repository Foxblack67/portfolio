import "./About.css";

import { motion } from "framer-motion";
import { FaCode, FaLaptopCode } from "react-icons/fa";


function About() {


    return (

        <section className="about" id="about">


            <motion.div

                className="about-container"

                initial={{
                    opacity: 0,
                    y: 50
                }}

                whileInView={{
                    opacity: 1,
                    y: 0
                }}

                transition={{
                    duration: 0.8
                }}

                viewport={{
                    once: true
                }}

            >


                <div className="about-header">

                    <p>
                        SOBRE MIM
                    </p>

                    <h2>
                        YHON <span>KENDER</span>
                    </h2>

                </div>



                <div className="about-grid">



                    <motion.div

                        className="fox-card"

                        whileHover={{
                            scale: 1.05
                        }}

                    >

                        <div className="fox-icon">

                            🦊

                        </div>


                        <h3>

                            Desenvolvedor

                        </h3>


                        <p>

                            Criando projetos, explorando tecnologia
                            e evoluindo constantemente.

                        </p>


                    </motion.div>





                    <div className="about-box">


                        <h3>

                            Minha jornada

                        </h3>


                        <p>

                            Sou estudante de Ciência da Computação e
                            desenvolvedor focado em criar interfaces,
                            aplicações web e aprender novas tecnologias.

                        </p>


                        <p>

                            Atualmente estudo React, JavaScript, Node.js
                            e C++, buscando transformar ideias em projetos reais.

                        </p>


                    </div>



                </div>




                <div className="about-skills">


                    <motion.div whileHover={{ scale: 1.08 }}>

                        <FaCode />

                        <span>
                            Front-end
                        </span>

                    </motion.div>



                    <motion.div whileHover={{ scale: 1.08 }}>

                        <FaLaptopCode />

                        <span>
                            Ciência da Computação
                        </span>

                    </motion.div>



                    <motion.div whileHover={{ scale: 1.08 }}>

                        <FaCode />

                        <span>
                            C++ / JavaScript
                        </span>

                    </motion.div>



                </div>



            </motion.div>


        </section>

    )

}


export default About;