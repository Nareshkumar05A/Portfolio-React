import React from "react";
import "./Service.css";
import serImg from "./serImg.png";
import java from "./java.png";
import Web from "./Web.png";

export default function Service() {
  return (
    <section className="service-section">
      <h1 className="section-title">My Service</h1>

      <div className="service-container">
        <div className="service-card">
          <img src={serImg} alt="FullStack Development" className="service-img" />
          <h2>FullStack Development</h2>
          <p>
            Building complete web applications using frontend and backend
            technologies.
          </p>
        </div>

        <div className="service-card">
          <img src={Web} alt="Web Development" className="service-img" />
          <h2>Web Development</h2>
          <p>
            Creating responsive and dynamic websites with modern web standards.
          </p>
        </div>

        <div className="service-card">
          <img src={java} alt="Java" className="service-img" />
          <h2>Java</h2>
          <p>
            Developing robust and scalable applications using Java technologies.
          </p>
        </div>
      </div>
    </section>
  );
}
