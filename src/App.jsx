import './App.css'

function App() {
  return (
    <div className="portfolio">

      {/* Navigation */}
      <nav className="navbar">
        <h2 className="logo">Portfolio<span>.</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Home Section */}
      <section className="hero" id="home">
        <div className="hero-text">
          <p className="welcome">WELCOME TO MY PORTFOLIO</p>

          <h1>Hi, I'm <span>Srivardhan</span></h1>

          <h2>AI & ML Student</h2>

          <p className="description">
            I'm a passionate student interested in technology,
            programming and Artificial Intelligence.
            I love learning new things and building creative projects.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn">View My Work</a>
            <a href="#contact" className="btn outline">Contact Me</a>
          </div>
        </div>

        <div className="hero-image">
          <div className="profile-circle">
            <span>SV</span>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section" id="about">
        <p className="small-heading">GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>
        <p>
          I am a B.Tech student specializing in Artificial
          Intelligence and Machine Learning. I enjoy coding,
          exploring new technologies and developing useful
          applications.
        </p>
      </section>

      {/* Skills Section */}
      <section className="section" id="skills">
        <p className="small-heading">WHAT I KNOW</p>
        <h2>My <span>Skills</span></h2>

        <div className="cards">
          {['Python', 'Java', 'HTML', 'CSS', 'JavaScript', 'React'].map(skill => (
            <div className="card" key={skill}>{skill}</div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section className="section" id="projects">
        <p className="small-heading">MY RECENT WORK</p>
        <h2>My <span>Projects</span></h2>

        <div className="cards">
          <div className="card">
            <h3>Portfolio Website</h3>
            <p>My personal portfolio using React and CSS.</p>
          </div>

          <div className="card">
            <h3>AI-Powered Student Study Assistant</h3>
            <p>A web application that helps students summarize notes, generate MCQs, create flashcards, and organize study schedules.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section" id="contact">
        <p className="small-heading">LET'S CONNECT</p>
        <h2>Contact <span>Me</span></h2>
        <p>Feel free to contact me for collaboration or opportunities.</p>
        <a href="mailto:yourmail@example.com" className="btn">
          Send Email
        </a>
      </section>

      <footer>
        © 2026 Srivardhan. All Rights Reserved.
      </footer>

    </div>
  )
}

export default App
