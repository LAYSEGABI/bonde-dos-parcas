import "./App.css";
import LogoPaq from "./assets/img/logo_paq.png";
import Arrow from "./assets/img/arrow.svg";
import HeroBg from "./assets/img/back-bonde.jpg";

function App() {
  return (
    <div className="landing-container">
      {/* HERO */}
      <section
        className="hero-section"
        style={{
          backgroundImage: `linear-gradient(rgba(44, 28, 15, 0.83), rgba(31, 20, 6, 0.9)), url(${HeroBg})`,
        }}
      >
        <header className="header">
          <div className="container header-content">
            <div className="logo-wrapper">
              <img src={LogoPaq} alt="Logo PAQ" />
            </div>

            <nav className="nav">
              <a href="#projeto">O Projeto</a>
              <a href="#parcas">Parças</a>
              <a href="#impacto">Impacto</a>
            </nav>
          </div>
        </header>

        <div className="hero-content container">
          <span className="hero-badge">🧡 FINANCIAMENTO COLETIVO</span>

          <h1>
            BONDE DOS PARÇAS:
            <br />
            <span>Faça parte da transformação.</span>
          </h1>

          <p>
            O Bonde dos Parças é a comunidade de pessoas que acreditam
            na potência da juventude periférica e fortalecem o PAQ todos
            os meses.
          </p>

          <div className="hero-buttons">
            <a
              href="https://www.catarse.me/bondedosparcas"
              target="_blank"
              rel="noreferrer"
              className="primary-btn"
            >
              ENTRAR PRO BONDE
            </a>

            <a href="#projeto" className="secondary-btn">
              CONHECER O PROJETO
            </a>
          </div>

          <a href="#projeto">
            <img src={Arrow} alt="Ver mais" className="arrow-down" />
          </a>
        </div>
      </section>

      {/* SOBRE */}
      <section className="section light-section" id="projeto">
        <div className="container">
          <div className="section-title">
            <span className="square"></span>
            <h2>QUEM SOMOS</h2>
          </div>

          <div className="text-content">
            <p>
              Nós somos o <strong>Prototipando a Quebrada</strong>, mas
              pode chamar de PAQ 😎
            </p>

            <p>
              Nossa missão é promover mobilidade social, conectando a
              juventude de periferia com as oportunidades do ecossistema
              de tecnologia.
            </p>

            <p>
              Somos uma comunidade de aprendizagem que desenvolve
              competências técnicas e socioemocionais, preparando jovens
              para o mercado de trabalho da tecnologia, mas também para
              a vida.
            </p>

            <div className="highlight-text">
              MAIS DO QUE ENSINAR TECNOLOGIA.
              <br />
              NÓS CONSTRUÍMOS FUTUROS.
            </div>
          </div>
        </div>
      </section>

      {/* O QUE É */}
      <section className="section dark-section" id="parcas">
        <div className="container">
          <div className="section-title white">
            <span className="square"></span>
            <h2>O QUE É O BONDE DOS PARÇAS?</h2>
          </div>

          <div className="dark-text">
            <p>
              Os parças são todas as pessoas que olham com admiração e
              respeito pro movimento que o PAQ está construindo e decidem:
            </p>

            <div className="quote-box">
              “Eu também quero fazer parte dessa transformação.”
            </div>

            <p>
              O Bonde dos Parças é um financiamento coletivo mensal que
              ajuda a manter nossa infraestrutura, apoiar os jovens e
              garantir que mais histórias continuem sendo transformadas.
            </p>
          </div>

          <div className="benefits-grid">
            <div className="benefit-card">
              <span className="emoji">🚀</span>
              <h3>PARTICIPA</h3>
              <p>
                Você acompanha de perto tudo que acontece dentro do PAQ.
              </p>
            </div>

            <div className="benefit-card">
              <span className="emoji">🧡</span>
              <h3>FORTALECE</h3>
              <p>
                Sua contribuição ajuda a manter laboratórios, bolsas e
                oportunidades.
              </p>
            </div>

            <div className="benefit-card">
              <span className="emoji">🔥</span>
              <h3>FAZ PARTE</h3>
              <p>
                Você entra pra comunidade que move transformação real.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACTO */}
      <section className="section light-section" id="impacto">
        <div className="container">
          <div className="section-title">
            <span className="square"></span>
            <h2>IMPACTO REAL</h2>
          </div>

          <div className="impact-grid">
            <div className="impact-card">
              <h3>+500</h3>
              <span>JOVENS IMPACTADOS</span>
              <p>
                Pessoas reais construindo novas perspectivas através da
                educação.
              </p>
            </div>

            <div className="impact-card">
              <h3>50%</h3>
              <span>EMPREGABILIDADE</span>
              <p>
                Jovens atuando dentro de empresas e projetos de tecnologia.
              </p>
            </div>

            <div className="impact-card">
              <h3>780k</h3>
              <span>REAIS INJETADOS</span>
              <p>
                Dinheiro que retorna para a quebrada através dos salários
                dos jovens formados.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="section-title">
            <span className="square"></span>
            <h2>A VOZ DA COMUNIDADE</h2>
          </div>

          <div className="testimonials-grid">
            <div className="testimonial-card">
              <p>
                “PAQ é força, resiliência e aprendizado. É onde erramos,
                acertamos e seguimos juntos.”
              </p>

              <div className="person">
                <div className="avatar">I</div>

                <div>
                  <strong>IGOR HORRIG</strong>
                  <span>Educando</span>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <p>
                “Fico o dia inteiro pensando na hora de chegar na unidade.
                O PAQ está sendo uma experiência incrível.”
              </p>

              <div className="person">
                <div className="avatar">A</div>

                <div>
                  <strong>ANDRÉ MORAES</strong>
                  <span>Imersão</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="final-cta">
        <div className="container final-wrapper">
          <h2>
            VAMOS JUNTOS MANTER
            <br />
            ESSA TRANSFORMAÇÃO?
          </h2>

          <p>
            Qualquer valor faz diferença.
            <br />
            O importante é fazer junto.
          </p>

          <a
            href="https://www.catarse.me/bondedosparcas"
            target="_blank"
            rel="noreferrer"
            className="final-btn"
          >
            🧡 QUERO FAZER PARTE DO BONDE
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-brand">
            <img src={LogoPaq} alt="PAQ" />

            <p>
              Obrigado por caminhar
              <br />
              com o PAQ.
            </p>
          </div>

          <div className="footer-links">
            <div>
              <h4>NAVEGAÇÃO</h4>

              <a href="#projeto">Projeto</a>
              <a href="#parcas">Parças</a>
              <a href="#impacto">Impacto</a>
            </div>

            <div>
              <h4>REDES</h4>

              <a
                href="https://www.instagram.com/prototipandoaquebrada/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>

              <a
                href="https://www.linkedin.com/company/prototipando-a-quebrada/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          💙 Juntos, seguimos movendo a transformação.
        </div>
      </footer>
    </div>
  );
}

export default App;