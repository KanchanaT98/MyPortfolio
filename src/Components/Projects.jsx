import React from "react"
import './Projects.css'
import project_array from '../assets/project_data.js'
import arrow from '../assets/right-arrow.png'

const initials = (name) => name
    .split(" ")
    .filter((word) => /^[A-Za-z]/.test(word))
    .slice(0, 3)
    .map((word) => word[0].toUpperCase())
    .join("");

const Projects = () => {

    const handleClick = () => {
        window.open("https://github.com/KanchanaT98?tab=repositories");
    }

    return(
        <div id="myProjects">
            <h1>My Projects</h1>
            <div className="myProjects-array">
                {project_array.map((project) => {
                    return (
                        <div className="project-card" key={project.p_no}>
                            {project.p_img
                                ? <img src={project.p_img} alt={project.p_name}/>
                                : <div className="project-card-fallback"><span>{initials(project.p_name)}</span></div>}
                            <h3>{project.p_name}</h3>
                            <p className="project-card-desc">{project.p_desc}</p>
                            <p className="project-card-stack">{project.p_stack}</p>
                        </div>
                    )
                })}
            </div>
            <div className="myProject-button" onClick={handleClick}>
                <p className="myProject-button-btnTitile">Visit GitHub</p>
                <img src={arrow} alt="" style={{width:"30px", height:"20px"}}/>
            </div>

        </div>
    )
}
export default Projects;
