import React from 'react';
import './App.css';
import Home from './Components/Home/Home.js';
import Contact from './Components/Contact/Contact.js'
import About from './Components/About/About.js';
import Service from './Components/Services/Service.js';
import Project from './Components/Project/Project.js';
import Nlogo from './Nlogo.jpeg'

function App() {
  const phoneNumber = "+919360898990";
  return (
    <>
       <nav className="navbar">
        <div className="logo-container">
            <img className="Nlogo" src={Nlogo} alt='NoImg'/>
            <span className="logo-text">Naresh</span>
        </div>
        <div className="nav-container">
          <a href="#Home" className="nav-link active">Home</a>
          <a href="#About" className="nav-link">About me</a>
          <a href="#Project" className="nav-link">Project</a>
          <a href="#service" className="nav-link">Services</a>
          <a href="#Contact" className="nav-link">Contact</a>
        </div>
        <div><button onClick={() => window.location.href = `tel:${phoneNumber}`} className="connect-btn">Connect with me</button>
  
</div>

        {/* <div><button className="connect-btn">Connect with me</button></div> */}
      </nav>

      <section id="Home" className="section"><Home /></section>
      <section id="About"><About /></section>
      <section id="Project" className="section"><Project /></section>
      <section id="service"><Service /></section>
      <section id="Contact"><Contact /></section>
    </>
  );
}

export default App;
