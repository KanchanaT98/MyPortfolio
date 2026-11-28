import React from 'react';
import './About.css';
import Web2 from '../assets/Web2.jpeg';

const About = () => {
    return(
        <div id="aboutme">
            <div className="title">
                <h1>About Me</h1>
            </div>
            <div className="info">
                <div className="left">
                    <img src={Web2} alt=""/>
                </div>
                <div className="right">
                    <div className="para">
                        <p>A full-stack software engineer who builds enterprise web systems end to end — from React JS and Material-UI
                            interfaces to .NET Core services designed on CLEAN architecture, backed by MSSQL, RabbitMQ and Redis.
                            A reliable and supportive team member who’s self-motivated to solve problems and complete any task with
                            absolute commitment.
                        </p>
                        <p>Currently working as an Associate Software Engineer at <span>Naturub Exports International (Pvt) Ltd, Panadura, Sri Lanka</span>,
                            where I build Enterprise Web Systems, RESTful APIs and debugging, and ship them through
                            Azure Pipelines.</p>
                        <p>B.Sc.(Hons) in Applied Sciences — <span>University of Peradeniya</span> &nbsp;|&nbsp; Reading for an
                            M.Sc. in Artificial Intelligence — <span>University of Moratuwa</span> (expected Jan. 2027)</p>
                    </div>
                    <div className="skills">
                        <div className='skill'><p>React JS</p><hr style={{width: "80%"}}/></div>
                        <div className='skill'><p>C# / .NET Core</p><hr style={{width: "80%"}}/></div>
                        <div className='skill'><p>MSSQL</p><hr style={{width: "70%"}}/></div>
                        <div className='skill'><p>Azure DevOps</p><hr style={{width: "60%"}}/></div>
                        <div className='skill'><p>Java / Spring Boot</p><hr style={{width: "55%"}}/></div>
                    </div>
                </div>
            </div>
    </div>
    )

}
export default About;