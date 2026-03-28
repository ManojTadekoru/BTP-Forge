import "./App.css";
import { useEffect, useState } from "react";
import CountUp from "react-countup";
import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import Lottie from "lottie-react";
import heroAnim from "./assets/hero.json";

function App() {
  const [active, setActive] = useState("home");

  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({
      behavior: "smooth"
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "services", "solutions", "about", "contact"];

      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop - 120;
          const bottom = top + el.offsetHeight;

          if (window.scrollY >= top && window.scrollY < bottom) {
            setActive(id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="app">

      {/* NAVBAR */}
      <div className="navbar">
        <div className="logo">☁ BTPForge</div>

        <div className="menu">
          <span className={active === "home" ? "active" : ""} onClick={() => scrollToSection("home")}>Home</span>
          <span className={active === "services" ? "active" : ""} onClick={() => scrollToSection("services")}>Services</span>
          <span className={active === "solutions" ? "active" : ""} onClick={() => scrollToSection("solutions")}>Solutions</span>
          <span className={active === "about" ? "active" : ""} onClick={() => scrollToSection("about")}>About</span>
          <span className={active === "contact" ? "active" : ""} onClick={() => scrollToSection("contact")}>Contact</span>

          <button className="primary-btn" onClick={() => scrollToSection("contact")}>
            Get Started
          </button>
        </div>
      </div>

      {/* HERO */}

<div id="home" className="hero">

  {/* LEFT */}
  <motion.div
    className="hero-left"
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
  >

    <h1 className="hero-title">
      We Build <br />
      <span className="gradient-text">SAP BTP</span> <br />
      Applications
    </h1>

    <p className="hero-subtitle">
      Modern. Scalable. Enterprise-Ready.
    </p>

    <div className="buttons">
      <button className="primary-btn">Get Started</button>
      <button className="secondary-btn">View Demo</button>
    </div>

  </motion.div>

  {/* RIGHT (3D ANIMATION) */}
  <motion.div
    className="hero-right"
    initial={{ opacity: 0, x: 60 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 1 }}
  >
    <Lottie animationData={heroAnim} loop={true} className="lottie" />
  </motion.div>

</div>

      {/* TRUST */}
      <div className="trusted">
        <h3>Trusted by Leading Enterprises</h3>

        <div className="slider">
          <div className="slide-track">
            <img src="/logos/SAP.png" alt="" />
            <img src="/logos/Accenture.png" alt="" />
            <img src="/logos/Canopus_logo.png" alt="" />
            <img src="/logos/Infosys_logo.png" alt="" />
            <img src="/logos/capgem.png" alt="" />
            <img src="/logos/Deloitte.png" alt="" />

            {/* duplicate */}
            <img src="/logos/SAP.png" alt="" />
            <img src="/logos/Accenture.png" alt="" />
            <img src="/logos/Canopus_logo.png" alt="" />
            <img src="/logos/Infosys_logo.png" alt="" />
            <img src="/logos/capgem.png" alt="" />
            <img src="/logos/Deloitte.png" alt="" />
          </div>
        </div>
      </div>

      {/* SERVICES */}
      <div id="services" className="section">
        <h2>Our Services</h2>

        <div className="cards">
          <div className="card">
            <img src="/icons/app.jpg" alt="" />
            <p>BTP App Development</p>
          </div>

          <div className="card">
            <img src="/icons/backend.jpg" alt="" />
            <p>CAP Backend Services</p>
          </div>

          <div className="card">
            <img src="/icons/ui.jpg" alt="" />
            <p>SAP Fiori / UI5 Frontend</p>
          </div>

          <div className="card">
            <img src="/icons/integration.jpg" alt="" />
            <p>S/4HANA Integration</p>
          </div>
        </div>
      </div>

      {/* STATS */}
      <div id="solutions" className="stats-section">
        <h2 className="stats-title">Our Impact in Numbers</h2>

        <div className="stats">
          <div className="stat">
            <h2><CountUp end={50} duration={2} />+</h2>
            <p>Projects Delivered</p>
          </div>

          <div className="stat">
            <h2><CountUp end={100} duration={2} />+</h2>
            <p>Happy Clients</p>
          </div>

          <div className="stat">
            <h2><CountUp end={99} duration={2} />%</h2>
            <p>Customer Satisfaction</p>
          </div>

          <div className="stat">
            <h2>24/7</h2>
            <p>Support Availability</p>
          </div>
        </div>
      </div>

      {/* WHY */}
      <div id="about" className="why-section">

        <motion.div
          className="why-left"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2>Why BTPForge?</h2>

          {[
            "100% SAP Native Development",
            "Scalable Cloud Architecture",
            "Secure & Compliant",
            "Faster Time to Market"
          ].map((item, i) => (
            <motion.div
              key={i}
              className="why-item"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2 }}
            >
              <span>✔</span>
              <p>{item}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="why-right"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          <img src="/dashboard.jpg" alt="dashboard" />
        </motion.div>
      </div>

      {/* CTA */}
      <motion.div
  id="contact"
  className="cta"
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>

  <h2>Ready to Build Your SAP BTP Application?</h2>

  <button className="cta-btn">
    Start Your Project
  </button>

</motion.div>

      {/* FOOTER */}
      <div className="footer">

        <div className="footer-container">

          <div className="footer-col brand">
            <h3>☁ BTPForge</h3>
            <p>Building scalable SAP BTP applications for modern enterprises.</p>

            <div className="socials">
              <FaLinkedin />
              <FaGithub />
              <FaEnvelope />
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <p onClick={() => scrollToSection("home")}>Home</p>
            <p onClick={() => scrollToSection("services")}>Services</p>
            <p onClick={() => scrollToSection("solutions")}>Solutions</p>
            <p onClick={() => scrollToSection("about")}>About</p>
            <p onClick={() => scrollToSection("contact")}>Contact</p>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <p>Email: contact@btpforge.com</p>
            <p>Phone: +91 91547 81247</p>
            <p>Location: Vijayawada, India</p>
          </div>

          <div className="footer-col newsletter">
            <h4>Stay Updated</h4>
            <div className="subscribe">
              <input type="email" placeholder="Enter your email" />
              <button>Subscribe</button>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          © 2026 BTPForge. All rights reserved.
        </div>
      </div>

    </div>
  );
}

export default App;