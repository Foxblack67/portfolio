import "./Hero.css";

import { motion } from "framer-motion";

import {
    FaGithub,
    FaLinkedin,
    FaReact,
    FaJs,
    FaNodeJs
} from "react-icons/fa";

import { SiCplusplus } from "react-icons/si";

import { TypeAnimation } from "react-type-animation";

import perfil from "./baixados.png";


function Hero() {

    return (

        <section className="hero">

            <motion.div

                className="hero-content"

                initial={{
                    opacity: 0,
                    x: -50
                }}

                animate={{
                    opacity: 1,
                    x: 0
                }}

                transition={{
                    duration: 0.8
                }}

            >

                <p className="welcome">
                    Olá, eu sou
                </p>


                <h1>
                    YHON <span>KENDER</span>
                </h1>


                <h2>

                    <TypeAnimation

                        sequence={[

                            "Desenvolvedor Back-end",
                            2000,

                            "Desenvolvedor Node.js",
                            2000,

                            "Desenvolvedor C++",
                            2000,

                            "Desenvolvedor Java",
                            2000,

                            "Estudante de Ciência da Computação",
                            2000,

                            "Criador de soluções digitais",
                            2000

                        ]}

                        speed={50}

                        repeat={Infinity}

                    />

                </h2>


                <p className="description">

                    Construindo soluções de software, APIs e aplicações modernas,
                    com foco em desenvolvimento Back-end e boas práticas de programação.

                </p>


                <div className="buttons">


                    <motion.a

                        href="#projects"

                        whileHover={{
                            scale: 1.1
                        }}

                        className="primary-btn"

                    >

                        Ver projetos


                    </motion.a>



                    <motion.a

                        href="#contact"

                        whileHover={{
                            scale: 1.1
                        }}

                        className="secondary-btn"

                    >

                        Contato


                    </motion.a>


                </div>



                <div className="techs">

                    <FaReact />

                    <FaJs />

                    <FaNodeJs />

                    <SiCplusplus />

                </div>




                <div className="socials">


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


            </motion.div>




            <div className="hero-circle">


                <div className="circle-inner">


                    <img

                        src={perfil}

                        alt="Yhon Kender"

                        className="profile-image"

                    />


                </div>


            </div>



        </section>

    )

}


export default Hero;