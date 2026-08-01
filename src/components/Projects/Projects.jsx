import "./Projects.css";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";


function Projects() {


    const projects = [

        {
            title: "Portfólio Web",
            description:
                "Portfólio moderno desenvolvido com React, JavaScript e animações.",
            tech: "React • CSS • Framer Motion"
        },


        {
            title: "Aplicações com API",
            description:
                "Projetos consumindo APIs externas usando JavaScript.",
            tech: "JavaScript • API • JSON"
        },


        {
            title: "Projetos em C++",
            description:
                "Programas e estudos focados em lógica e programação.",
            tech: "C++ • Algoritmos"
        }


    ];



    return (

        <section className="projects" id="projects">


            <motion.div

                className="projects-title"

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
                    Meus trabalhos
                </p>


                <h2>
                    Projetos
                </h2>


            </motion.div>




            <div className="projects-container">


                {
                    projects.map((project, index) => (


                        <motion.div

                            className="project-card"

                            key={index}


                            initial={{
                                opacity: 0,
                                y: 50
                            }}


                            whileInView={{
                                opacity: 1,
                                y: 0
                            }}


                            whileHover={{
                                scale: 1.05
                            }}


                            transition={{
                                duration: .5,
                                delay: index * .15
                            }}

                        >


                            <div className="project-image">

                                <span>
                                    {index + 1}
                                </span>

                            </div>



                            <div className="project-content">


                                <h3>
                                    {project.title}
                                </h3>


                                <p>
                                    {project.description}
                                </p>


                                <small>
                                    {project.tech}
                                </small>



                                <div className="project-buttons">


                                    <a href="#">

                                        <FaGithub />

                                        Código

                                    </a>



                                    <a href="#">

                                        <FaExternalLinkAlt />

                                        Demo

                                    </a>


                                </div>


                            </div>


                        </motion.div>


                    ))
                }


            </div>



        </section>

    )


}


export default Projects;