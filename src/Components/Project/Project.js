import React from "react";
import "./Project.css";

import Fivver from "./Fivver.png";
import Quiz from "./Quiz.jpeg";
import Todo from "./Todo.png";
import ECommerce from "./ECommerce.png";
import guessNum from "./guessNum.png";

export default function Project() {
  const projectList = [
    { id: "01", title: "Fiverr Clone", img: Fivver, desc: "Freelance marketplace UI" },
    { id: "02", title: "Quiz App", img: Quiz, desc: "MCQ-based test system" },
    { id: "03", title: "Todo App", img: Todo, desc: "Task management interface" },
    { id: "04", title: "E-Commerce", img: ECommerce, desc: "Product listing with cart" },
    { id: "05", title: "Guess Number", img: guessNum, desc: "Interactive mini-game" },
  ];

  return (
    <section className="projects-section">
      <h1 className="projects-title">My Projects</h1>
      <div className="projects-grid">
        {projectList.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-id">{project.id}</div>
            <img src={project.img} alt={project.title} className="project-img" />
            <h2 className="project-name">{project.title}</h2>
            <p className="project-desc">{project.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
