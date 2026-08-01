import "./Skills.css";
import { motion } from "framer-motion";

import {
    FaReact,
    FaJs,
    FaNodeJs,
    FaHtml5,
    FaCss3Alt,
    FaGitAlt
} from "react-icons/fa";

import { SiCplusplus } from "react-icons/si";


function Skills() {

    const skills = [

        {
            name: "React",
            icon: <FaReact />
        },

        {
            name: "JavaScript",
            icon: <FaJs />
        },

        {
            name: "Node.js",
            icon: <FaNodeJs />
        },

        {
            name: "HTML",
            icon: <FaHtml5 />
        },

        {
            name: "CSS",
            icon: <FaCss3Alt />
        },

        {
            name: "C++",
            icon: <SiCplusplus />
        },

        {
            name: "Git",
            icon: <FaGitAlt />
        }

    ];


    return (

        <section className="skills" id="skills">


            <motion.div

                className="skills-title"

                initial={{
                    opacity: 0,
                    y: 40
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
                    Minhas ferramentas
                </p>

                <h2>
                    Skills
                </h2>


            </motion.div>




            <div className="skills-container">


                {skills.map((skill, index) => (


                    <motion.div

                        className="skill-card"

                        key={index}


                        whileHover={{
                            scale: 1.08,
                            y: -10
                        }}


                        initial={{
                            opacity: 0,
                            y: 40
                        }}


                        whileInView={{
                            opacity: 1,
                            y: 0
                        }}


                        transition={{
                            duration: .5,
                            delay: index * .1
                        }}

                    >


                        <div className="skill-icon">

                            {skill.icon}

                        </div>


                        <h3>
                            {skill.name}
                        </h3>


                    </motion.div>


                ))}


            </div>


        </section>

    )

}


export default Skills;