import React from "react";
import "./About.css";
import NareshImg from "./NareshImg.jpg";

export default function About() {
  return (
    <section className="about-section" id="about">
          <h2 className="about-title">
            About <span>Me</span>
          </h2>
      <div className="about-container">
        <div className="about-img">
          <div className="img-frame">
            <img className="image" src={NareshImg} alt="Naresh" />
            <div className="img-glow" />
          </div>
        </div>

        <div>
          <div className="about-content">
          <p className="about-text">
            I am a passionate MERN Stack Developer skilled in building full-stack web applications. Through my academic projects, I have gained practical experience in both frontend and backend development.
          </p>
          <p className="about-another-text">
            I enjoy building responsive, user-friendly interfaces and developing efficient backend systems. My enthusiasm for learning and dedication to quality help me deliver the best in every project I work on.
          </p>

          <div className="skills">
            <div className="skill">
              <span className="skill-name">React.js</span>
              <div className="progress-bar">
                <div className="progress" style={{ width: "80%" }}></div>
              </div>
            </div>

            <div className="skill">
              <span className="skill-name">Node.js</span>
              <div className="progress-bar">
                <div className="progress" style={{ width: "80%" }}></div>
              </div>
            </div>

            <div className="skill">
              <span className="skill-name">Express.js</span>
              <div className="progress-bar">
                <div className="progress" style={{ width: "50%" }}></div>
              </div>
            </div>

            <div className="skill">
              <span className="skill-name">MongoDB</span>
              <div className="progress-bar">
                <div className="progress" style={{ width: "50%" }}></div>
              </div>
            </div>

            <div className="skill">
              <span className="skill-name">HTML</span>
              <div className="progress-bar">
                <div className="progress" style={{ width: "95%" }}></div>
              </div>
            </div>

            <div className="skill">
              <span className="skill-name">CSS</span>
              <div className="progress-bar">
                <div className="progress" style={{ width: "90%" }}></div>
              </div>
            </div>

            <div className="skill">
              <span className="skill-name">JavaScript</span>
              <div className="progress-bar">
                <div className="progress" style={{ width: "50%" }}></div>
              </div>
            </div>
          </div>
          </div>
        </div>
           
      </div>
          <div className="about-stats">
            <div className="stat">
              <h3 className="number">3+</h3>
              <p>INTERNSHIPS COMPLETED</p>
            </div>

            <div className="stat">
              <h3 className="number">20+</h3>
              <p>PROJECTS COMPLETED</p>
            </div>

            <div className="stat">
              <h3 className="number">6</h3>
              <p>MONTHS EXPERIENCE</p>
            </div>
          </div>
     
    </section>
  );
}
