import profileImage from "./assets/images/profile.jpg";

function App() {
  return (
    <>
      <header className="header">
        <div className="container header-content">
          <div className="logo">E.W.</div>

          <nav className="nav">
            <a href="#sobre">Sobre</a>
            <a href="#projetos">Projetos</a>
            <a href="#habilidades">Habilidades</a>
            <a href="#contato" className="btn-nav">
              Contato
            </a>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-text">
            <h1>Erick Weber</h1>
            <h2>Desenvolvedor Front-end</h2>

            <p>
              Olá! Sou Erick Weber, um desenvolvedor Front-end especializado na
              criação de sites robustos e interativos. Possuo experiência em
              diversas tecnologias.
            </p>
          </div>

          <div className="hero-avatar">
            <img src={profileImage} alt="Foto de perfil" />
          </div>
        </div>
      </section>

      <section id="sobre" className="section">
        <div className="container">
          <h3 className="section-title">Sobre</h3>
          <p className="section-text">
            Gosto muito da area de desenvolvimento e quero trabalhar com isso
            atualmente esse não e meu ramo :/
          </p>
        </div>
      </section>

      <section id="projetos" className="section">
        <div className="container">
          <h3 className="section-title">Projetos</h3>

          <div className="card-conteiner">
            <a
              href="https://github.com/ErickWeberDev/Ja-foi"
              className="projects-grid"
              target="_black"
            >
              <div className="project-card">
                <div>
                  <h4>Ja-Foi</h4>
                  <p>Uma aplicação feita para estudantes.</p>
                  <div className="stack">
                    Tailwind • Vite/React • TypeScript
                  </div>
                </div>
              </div>
            </a>
            <a
              href="https://github.com/ErickWeberDev/Ciclo-de-estudos"
              className="projects-grid"
              target="_black"
            >
              <div className="project-card">
                <div>
                  <h4>Ciclo-de-estudos</h4>
                  <p>Gerencie seus estudos.</p>
                  <div className="stack">HTML • CSS • JS</div>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section id="habilidades" className="section">
        <div className="container skills-grid">
          <div>
            <h3 className="section-title">Habilidades</h3>

            <div className="skill">
              <span>React</span>
              <div className="bar">
                <div style={{ width: "100%" }}></div>
              </div>
            </div>
            <div className="skill">
              <span>Tailwind</span>
              <div className="bar">
                <div style={{ width: "100%" }}></div>
              </div>
            </div>

            <div className="skill">
              <span>TypeScript</span>
              <div className="bar">
                <div style={{ width: "100%" }}></div>
              </div>
            </div>

            <div className="skill">
              <span>JS</span>
              <div className="bar">
                <div style={{ width: "100%" }}></div>
              </div>
            </div>

            <div className="skill">
              <span>HTML 5</span>
              <div className="bar">
                <div style={{ width: "100%" }}></div>
              </div>
            </div>
            <div className="skill">
              <span>CSS</span>
              <div className="bar">
                <div style={{ width: "100%" }}></div>
              </div>
            </div>
          </div>

          <div id="contato">
            <h3 className="section-title">Entre em contato comigo!</h3>
            <p className="section-text">
              Vamos conversar por e-mail para trocar ideias e oportunidades.
            </p>

            <a href="#" className="btn-primary">
              Enviar Mensagem
            </a>

            <div className="email">erick.weber.dev@email.com</div>

            <nav className="links">
              <a
                href="https://www.linkedin.com/in/erick-weber-dev/"
                target="_black"
              >
                Link Edin
              </a>
              <a
                href="https://github.com/ErickWeberDev?tab=repositories"
                target="_black"
              >
                Git Hub
              </a>
            </nav>
          </div>
        </div>
      </section>
    </>
  );
}

export default App;
