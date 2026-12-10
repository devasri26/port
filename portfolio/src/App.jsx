
import './App.css'

function App() {
  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo">
          Devasri<span></span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#certifications">Certifications</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="nav-btn">
          Let's Talk
        </a>
      </header>


      {/* HERO SECTION */}
      <section id="home" className="hero section-container">

        <div className="hero-content">

          <p className="eyebrow">
            FULL STACK DEVELOPER
          </p>

          

          <p className="hero-description">
            I build responsive web applications and intelligent,
            AI-powered solutions that solve real-world problems.
          </p>

          <div className="hero-buttons">

            <a href="#projects" className="primary-btn">
              Explore My Work
            </a>

            <a
              href="/resume.pdf"
              download="Devasri_Resume.pdf"
              className="secondary-btn"
            >
              Download Resume
            </a>

          </div>

          <p className="location">
            Coimbatore
          </p>

        </div>


        {/* PROFILE PHOTO */}
        <div className="hero-side">

          <div className="hero-photo">

            <img
              src="/devasri.jpeg"
              alt="Devasri - Full Stack Developer"
            />

          </div>

        </div>

      </section>


      {/* ABOUT SECTION */}
      <section id="about" className="section-container section">

        <p className="eyebrow">
          GET TO KNOW ME
        </p>

        <h2 className="section-title">
          About Me
        </h2>

        <div className="about-content">

          <div>
            <h3>
              Turning Ideas Into Digital Solutions.
            </h3>
          </div>

          <div>

            <p>
              I am a results-oriented Full Stack Developer
              passionate about engineering high-performance
              web applications and designing intelligent,
              AI-powered solutions. With key expertise in
              JavaScript, React, and server-side ecosystems,
              I build responsive user interfaces backed by
              stable architecture.
            </p>

            <h3 className="capability-heading">
              Capabilities
            </h3>

            <p>
              Web Application Development · Responsive UI Design ·
              AI-Powered Solutions · Database Integration
            </p>

          </div>

        </div>

      </section>


      {/* TECHNICAL SKILLS */}
      <section id="skills" className="section-container section">

        <p className="eyebrow">
          WHAT I WORK WITH
        </p>

        <h2 className="section-title">
          Technical Skills
        </h2>

        <div className="skills-grid">

          <div className="skill-card">
            <h3>Frontend Development</h3>
            <p>React · JavaScript · HTML · CSS </p>
          </div>

          <div className="skill-card">
            <h3>Backend & Database</h3>
            <p>MongoDB,MYSQL</p>
          </div>

          <div className="skill-card">
            <h3>Languages</h3>
            <p>Java · Python</p>
          </div>

          <div className="skill-card">
            <h3>DevOps & Tooling</h3>
            <p>Git · GitHub · Vercel · Render</p>
          </div>

        </div>

      </section>


      {/* FEATURED PROJECTS */}
      <section id="projects" className="section-container section">

        <p className="eyebrow">
          MY RECENT WORK
        </p>

        <h2 className="section-title">
          Featured Projects
        </h2>

        <div className="projects-grid">

          <div className="project-card">

            <span className="project-label">
              
            </span>

            <h3>LinkFlow AI</h3>

            <p>
              An AI-driven link automation and intelligent
              workflow platform. Automates redirect structures,
              analyzes click paths, and generates smart short
              URLs based on contextual rules.
            </p>

            <div className="project-tech">
              AI · Automation · Web Development
            </div>

          </div>


          <div className="project-card">

            <span className="project-label">
             
            </span>

            <h3>DE-Risk AI</h3>

            <p>
              A predictive software development risk tool.
              Evaluates project complexity, code churn, and
              velocity to forecast project delays or delivery
              failures before they happen.
            </p>

            <div className="project-tech">
              AI · Risk Prediction · Analytics
            </div>

          </div>

        </div>

      </section>


      {/* EXPERIENCE */}
      <section id="experience" className="section-container section">

        <p className="eyebrow">
          MY PROFESSIONAL JOURNEY
        </p>

        <h2 className="section-title">
          Experience
        </h2>

        <div className="experience-list">

          <div className="experience-item">

            <span>01</span>

            <div>
              <h3>Full Stack Development Intern</h3>
              <p>Appin Technology</p>
            </div>

          </div>


          <div className="experience-item">

            <span>02</span>

            <div>
              <h3>Mobile Application Developer Intern</h3>
              <p>Xyvarah Informatics</p>
            </div>

          </div>

        </div>

      </section>
     

{/* EDUCATION SECTION */}
<section id="education" className="section-container section">

  <p className="eyebrow">
    MY ACADEMIC BACKGROUND
  </p>

  <h2 className="section-title">
    Education
  </h2>

  <div className="education-card">

    <div className="education-year">
      2023 — 2027
    </div>

    <div className="education-details">
      <h3>
        Bachelor of Computer Science and Engineering
      </h3>

      <h4>
        Dr. N.G.P. Institute of Technology
      </h4>

      <p>
        Coimbatore, Tamil Nadu
      </p>
    </div>

    <div className="education-icon">
      <span>🎓</span>
    </div>

  </div>

</section>




      {/* CERTIFICATIONS */}
      <section
        id="certifications"
        className="section-container section"
      >

        <p className="eyebrow">
          LEARNING & ACHIEVEMENTS
        </p>

        <h2 className="section-title">
          Certifications
        </h2>

        <div className="certificates-grid">

          <div className="certificate-card">

            <span className="certificate-label">
              NPTEL / IIT KHARAGPUR
            </span>

            <h3>Cloud Computing</h3>

            <span className="certificate-grade">
              Elite
            </span>

            <p>
              Comprehensive study of cloud virtualization
              architecture, services, scaling strategies,
              and resource management.
            </p>

          </div>


          <div className="certificate-card">

            <span className="certificate-label">
              NPTEL / IIT KHARAGPUR
            </span>

            <h3>Introduction to Internet of Things</h3>

            <span className="certificate-grade">
              Elite + Silver
            </span>

            <p>
              In-depth focus on IoT network architecture,
              sensor protocols, edge computing integration,
              and communication models.
            </p>

          </div>

        </div>

      </section>


      {/* CONTACT */}
      <section
        id="contact"
        className="section-container section contact"
      >

        <p className="eyebrow">
          LET'S CONNECT
        </p>

        <h2 className="section-title">
          Get in Touch
        </h2>

        <p className="contact-description">
          I am open to discuss web engineering roles,
          AI projects, collaborations, and open-source
          contributions.
        </p>

        <a
          href="mailto:gdevasri26@gmail.com"
          className="contact-link"
        >
          gdevasri26@gmail.com
        </a>

        <div className="social-links">

          <a
            href="https://www.linkedin.com/in/devasri-g-86186b3a0/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/devasri26"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

        </div>

      </section>


      {/* FOOTER */}
      <footer className="footer">

        <p>
      
        </p>

        <a href="#home">
          Back to top ↑
        </a>

      </footer>

    </div>
  )
}

export default App
