import React from "react";
import "./Home.css";
import NareshImg from "./NareshImg.jpg";
import Facebook from "./Facebook.png";
import Google from "./Google.png";
import Instagram from "./Instagram.png";
import Linkedin from "./Linkedin.png";
import Website from "./Website.jpg";

export default function Home() {
  return (
    <section className="home-section" id="home">
      <div className="home-container">
        <div className="home-image">
          <img className="image" src={NareshImg} alt="Naresh" />
        </div>

        <div className="home-content">
          <h1>
            I'm <span className="highlight-name">Naresh</span>{" "}
            <span className="highlight-surname">Kumar A</span> Full Stack
            Developer.
          </h1>
          <p>
            Creative and detail-oriented Full Stack Developer turning complex
            challenges into seamless digital experiences.
          </p>

          <div className="social-icons">
            <a href="https://www.google.com/"><img src={Google} alt="Google" /></a>
            <a href="https://m.facebook.com/profile.php?id=100057422228086"><img src={Facebook} alt="Facebook" /></a>
            
            <a href="https://www.instagram.com/nareshlaesn005?igsh=c2hwcWRheGJsdHh1"><img src={Instagram} alt="Instagram" /></a>
            <a href="https://www.linkedin.com/in/nareshkumar-dev/"><img src={Linkedin} alt="Linkedin"/></a>
            <img src={Website} alt="Website" />
          </div>

          <div className="btn-container">
            <a href={`${process.env.PUBLIC_URL}/ResumeNaresh.pdf`} download="ResumeNaresh.pdf" className="cv-btn">DOWNLOAD CV</a>
          </div>

        </div>
      </div>
    </section>
  );
}
