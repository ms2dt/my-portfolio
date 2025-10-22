import './index.css';

function App() {
  const techs = [
    "HTML", "CSS", "JavaScript", "React", "Vite",
    "Node.js", "Express", "Git", "GitHub", "Webpack",
    "Rollup", "Figma", "Photoshop", "Firebase",
    "Supabase", "Responsive Design", "UI/UX",
    "Testing", "REST API", "GraphQL"
  ];

  const projects = [
    "Portfolio Saytı", "Todo App", "Weather App", "Blog Platforması",
    "E-commerce Demo", "Chat App", "Movie Finder", "Task Manager"
  ];

  const scrollToContact = () => {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  };

  const particles = Array.from({ length: 30 });

  return (
    <div className="container">

      {/* Floating background */}
      <div className="floating-bg">
        {particles.map((_, i) => (
          <div
            key={i}
            className="circle"
            style={{
              width: `${Math.random()*50+10}px`,
              height: `${Math.random()*50+10}px`,
              left: `${Math.random()*100}%`,
              background: `hsl(${Math.random()*360}, 70%, 60%)`,
              animationDuration: `${Math.random()*10+10}s`,
              animationDelay: `${Math.random()*5}s`
            }}
          />
        ))}
      </div>

      {/* Header */}
      <header className="header">
        <div className="title-container">
          <h1 className="title">Sedat Developer</h1>
        </div>
        <p className="subtitle">Frontend & Fullstack Developer</p>
      </header>

      {/* Bacarıqlar */}
      <section className="skills">
        <h2>Bacarıqlar & Texnologiyalar</h2>
        <div className="tech-cards">
          {techs.map((tech, i) => (
            <div key={i} className="tech-card">{tech}</div>
          ))}
        </div>
      </section>

      {/* Layihələr */}
      <section className="projects">
        <h2>Layihələr</h2>
        <div className="projects-grid">
          {projects.map((proj, i) => (
            <div key={i} className="project-card">{proj}</div>
          ))}
        </div>
      </section>

      {/* Əlaqə button */}
      <button className="contact-btn" onClick={scrollToContact}>
        Əlaqə
      </button>

      {/* Əlaqə */}
      <section className="contact" id="contact">
        <h2>Əlaqə</h2>
        <p>Email: <a href="mailto:memmedlisedat66@gmail.com">memmedlisedat66@gmail.com</a></p>
        <p>Telefon: <a href="tel:+994557509630">(+994) 55 750 96 30</a></p>
        <p>Instagram: <a href="https://www.instagram.com/ms2dt/" target="_blank" rel="noopener noreferrer">ms2dt</a></p>
      </section>

      <footer className="footer">
        <p>© 2025 Sedat Məmmədli. Bütün hüquqlar qorunur.</p>
      </footer>

    </div>
  );
}

export default App;