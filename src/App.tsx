import { useState } from "react";
import headshot from "./assets/images/headshot.webp";
import sampleSpace from "./assets/images/sample-space-preview.webp";
import "./App.css";

type Focus = "engineering" | "sales";
const resume = "/Jordan-Skomal-Resume.pdf";

function TransferDiagram() {
  return (
    <div
      className="transfer-diagram"
      role="img"
      aria-label="Client sends sequenced UDP packets to a server; retransmission handles missing packets and SHA-256 verifies file integrity."
    >
      <div className="diagram-topline">
        <span>RELIABLE TRANSFER / UDP</span>
        <span>C · Linux</span>
      </div>
      <div className="network-nodes">
        <div>
          <span className="terminal-icon" aria-hidden="true">
            &gt;_
          </span>
          <strong>Client</strong>
          <small>Split & sequence</small>
        </div>
        <div className="packet-stream" aria-hidden="true">
          <i />
          <i />
          <i className="missing" />
          <i />
          <i />
        </div>
        <div>
          <span className="terminal-icon" aria-hidden="true">
            &gt;_
          </span>
          <strong>Server</strong>
          <small>Receive & rebuild</small>
        </div>
      </div>
      <div className="retry-line">
        <span>Packet loss</span>
        <span>Retransmit & recover</span>
      </div>
      <div className="integrity-check">
        <span aria-hidden="true">✓</span> SHA-256 integrity verification
      </div>
      <p className="diagram-caption">Protocol overview</p>
    </div>
  );
}

function App() {
  const [focus, setFocus] = useState<Focus>("engineering");
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Jordan Skomal home">
          js<span>.</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
        </nav>
        <a className="header-contact" href="mailto:jskomal@gmail.com">
          Let’s talk
        </a>
      </header>
      <main id="main">
        <section
          className="hero section-shell"
          id="home"
          aria-labelledby="hero-title"
        >
          <div className="hero-copy">
            <p className="eyebrow">Jordan Skomal / Denver, Colorado</p>
            <h1 id="hero-title">
              Technical mind.
              <br />
              <span>Human connection.</span>
            </h1>
            <p className="hero-intro">
              I build software and help people get value from it.
            </p>
            <p className="hero-description">
              Software development meets proven sales experience. I turn
              customer needs into practical solutions, from responsive
              applications to the conversations that help people use them.
            </p>
            <div className="actions">
              <a className="button primary" href="#work">
                Explore my work
              </a>
              <a className="button secondary" href={resume} download>
                Download resume
              </a>
            </div>
            <div className="hero-links">
              <a href="https://github.com/jskomal">GitHub</a>
              <a href="https://www.linkedin.com/in/jskomal/">LinkedIn</a>
              <span>Software engineering · Technical sales</span>
            </div>
          </div>
          <div className="portrait-composition">
            <div className="portrait-frame">
              <img
                src={headshot}
                alt="Jordan Skomal"
                width="440"
                height="520"
              />
              <span className="portrait-caption">
                Developer. Customer advocate. Jazz musician.
              </span>
            </div>
            <div className="portrait-note">
              <span className="note-symbol" aria-hidden="true">
                ♪
              </span>
              <p>
                Good solutions start
                <br />
                with good listening.
              </p>
            </div>
          </div>
        </section>
        <section
          className="proof-strip"
          aria-label="Sales results at MakeMusic, 2017 to 2019"
        >
          <div className="section-shell proof-inner">
            <p>
              Technical depth.
              <br />
              <strong>Commercial experience.</strong>
              <span>MakeMusic / 2017–2019</span>
            </p>
            <div>
              <strong>$750K+</strong>
              <span>in product & service sales</span>
            </div>
            <div>
              <strong>114%</strong>
              <span>of sales goal achieved</span>
            </div>
            <div>
              <strong>3,200+</strong>
              <span>client account portfolio</span>
            </div>
          </div>
        </section>
        <section
          className="work-section section-shell"
          id="work"
          aria-labelledby="work-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">Selected engineering work</p>
              <h2 id="work-title">Ideas, made tangible.</h2>
            </div>
            <p>
              From a creative web experience
              <br />
              to the packets moving underneath it.
            </p>
          </div>
          <article className="project">
            <a
              className="project-image sample-image"
              href="https://samplespace.surge.sh/"
              aria-label="Open Sample Space live demo"
            >
              <img
                src={sampleSpace}
                alt="Sample Space educational drum machine interface"
                loading="lazy"
                width="700"
                height="440"
              />
            </a>
            <div className="project-copy">
              <p className="eyebrow">Full-stack / Music & education</p>
              <h3>Sample Space</h3>
              <p className="project-description">
                Space sounds. Real-time rhythm. A full-stack educational drum
                machine that turns NASA audio samples into an interactive way to
                learn and create.
              </p>
              <dl className="project-evidence">
                <div>
                  <dt>The challenge</dt>
                  <dd>
                    Connect responsive interfaces, audio assets, and low-latency
                    playback in one hands-on experience.
                  </dd>
                </div>
                <div>
                  <dt>My contribution</dt>
                  <dd>
                    Built React and TypeScript interfaces, REST services, a
                    Rails backend, and AWS S3 storage, with end-to-end Cypress
                    tests.
                  </dd>
                </div>
              </dl>
              <ul className="tags" aria-label="Sample Space technologies">
                {["React", "TypeScript", "Rails", "AWS S3", "Cypress"].map(
                  (t) => (
                    <li key={t}>{t}</li>
                  ),
                )}
              </ul>
              <div className="project-actions">
                <a href="https://samplespace.surge.sh/">Live demo</a>
                <a href="https://github.com/Sample-Space/sampleSpaceFE">
                  Source code
                </a>
              </div>
            </div>
          </article>
          <article className="project">
            <div className="project-image systems-image">
              <TransferDiagram />
            </div>
            <div className="project-copy">
              <p className="eyebrow">Systems / Network programming</p>
              <h3>Distributed File Transfer</h3>
              <p className="project-description">
                Making unreliable transport reliable. A Linux client-server
                application built around a custom UDP protocol.
              </p>
              <dl className="project-evidence">
                <div>
                  <dt>The challenge</dt>
                  <dd>
                    Preserve file integrity when packets can be lost or arrive
                    out of order.
                  </dd>
                </div>
                <div>
                  <dt>My contribution</dt>
                  <dd>
                    Engineered packet sequencing, retransmission, and SHA-256
                    integrity verification in C.
                  </dd>
                </div>
              </dl>
              <ul className="tags" aria-label="File transfer technologies">
                {["C", "UDP", "SHA-256", "Linux"].map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="project-actions">
                <a href="mailto:jskomal@gmail.com?subject=Distributed%20File%20Transfer%20project">
                  Discuss this project
                </a>
              </div>
            </div>
          </article>
          <article className="plugin-project">
            <div>
              <p className="eyebrow">Java / Desktop plugin</p>
              <h3>Gielinor Postcards</h3>
              <p>
                Turn an in-game moment into a keepsake. A Java plugin that
                captures screenshots, hides UI clutter, applies photo filters,
                and exports styled postcards.
              </p>
            </div>
            <div>
              <ul className="tags" aria-label="Gielinor Postcards technologies">
                {["Java", "RuneLite API", "Swing / AWT", "Gradle"].map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <a
                className="text-link"
                href="mailto:jskomal@gmail.com?subject=Gielinor%20Postcards%20project"
              >
                Ask me about the build
              </a>
            </div>
          </article>
        </section>
        <section
          className="approach-section"
          id="approach"
          aria-labelledby="approach-title"
        >
          <div className="section-shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">One background. Two perspectives.</p>
                <h2 id="approach-title">
                  Built for the conversation
                  <br />
                  and the code.
                </h2>
              </div>
              <p>
                Explore what I bring to engineering
                <br />
                and customer-facing technology roles.
              </p>
            </div>
            <div
              className="focus-tabs"
              role="group"
              aria-label="Choose a career perspective"
            >
              <button
                type="button"
                aria-pressed={focus === "engineering"}
                aria-controls="focus-panel"
                onClick={() => setFocus("engineering")}
              >
                Software engineering
              </button>
              <button
                type="button"
                aria-pressed={focus === "sales"}
                aria-controls="focus-panel"
                onClick={() => setFocus("sales")}
              >
                Technical sales
              </button>
            </div>
            <div id="focus-panel" className="focus-panel" aria-live="polite">
              {focus === "engineering" ? (
                <>
                  <div>
                    <span className="panel-label">
                      The engineering perspective
                    </span>
                    <h3>
                      From customer requirements
                      <br />
                      to working software.
                    </h3>
                    <p>
                      I scope features, build responsive applications, connect
                      services, troubleshoot issues, and document the result. My
                      work spans web interfaces, APIs, systems programming, and
                      desktop tools.
                    </p>
                  </div>
                  <ul className="capability-list">
                    <li>
                      <strong>Applications & integrations</strong>
                      <span>
                        React, TypeScript, Node.js, REST APIs, and relational
                        databases.
                      </span>
                    </li>
                    <li>
                      <strong>Systems & networking</strong>
                      <span>
                        C, Linux, custom UDP protocols, and data integrity.
                      </span>
                    </li>
                    <li>
                      <strong>Steady delivery</strong>
                      <span>
                        Git workflows, automated testing, and documentation that
                        helps the next developer.
                      </span>
                    </li>
                  </ul>
                </>
              ) : (
                <>
                  <div>
                    <span className="panel-label">
                      The customer perspective
                    </span>
                    <h3>
                      Understand the need.
                      <br />
                      Make the value clear.
                    </h3>
                    <p>
                      At MakeMusic, I worked with customers and product teams to
                      identify needs, demonstrate the software, and help
                      customers get started. I pair that commercial experience
                      with the technical context to ask better questions.
                    </p>
                  </div>
                  <ul className="capability-list">
                    <li>
                      <strong>Discovery & product guidance</strong>
                      <span>
                        Translate customer needs into practical solutions and
                        relevant demonstrations.
                      </span>
                    </li>
                    <li>
                      <strong>Account ownership</strong>
                      <span>
                        Managed relationships across 3,200+ accounts while
                        coordinating with internal teams.
                      </span>
                    </li>
                    <li>
                      <strong>Commercial results</strong>
                      <span>
                        More than $750K in product and service sales at 114% of
                        goal.
                      </span>
                    </li>
                  </ul>
                </>
              )}
            </div>
          </div>
        </section>
        <section
          className="experience-section section-shell"
          id="experience"
          aria-labelledby="experience-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">Experience that connects</p>
              <h2 id="experience-title">
                Software, customers,
                <br />
                and everything between.
              </h2>
            </div>
            <a className="text-link" href={resume} download>
              Download full resume
            </a>
          </div>
          <div className="experience-row">
            <div>
              <h3>Freelance Developer</h3>
              <p>Independent / Denver, CO</p>
            </div>
            <span className="experience-date">2023–Present</span>
            <p>
              Turn client requests into scoped features, clean designs, and
              responsive applications. Connect services, fix issues, and
              document the work using Git workflows and automated testing.
            </p>
          </div>
          <div className="experience-row">
            <div>
              <h3>Sales Manager</h3>
              <p>MakeMusic, Inc. / Boulder, CO</p>
            </div>
            <span className="experience-date">2017–2019</span>
            <p>
              Owned a 3,200+ account portfolio, helped customers understand and
              adopt the software, and brought in more than $750K at 114% of
              sales goal.
            </p>
          </div>
          <div className="experience-row">
            <div>
              <h3>Sales Associate</h3>
              <p>RadioShack</p>
            </div>
            <span className="experience-date">2009–2010 seasonal / 2015</span>
            <p>
              Listened to customers, matched products to their needs, handled
              returns, and took responsibility for store opening and closing.
            </p>
          </div>
        </section>
        <section
          className="about-section section-shell"
          id="about"
          aria-labelledby="about-title"
        >
          <div>
            <p className="eyebrow">A little about me</p>
            <h2 id="about-title">
              Different disciplines.
              <br />
              The same curiosity.
            </h2>
            <div className="education-note">
              <strong>Computer Science, B.A. / 2026</strong>
              <span>University of Colorado Denver</span>
              <strong>Software Engineering / 2021–2022</strong>
              <span>Turing School of Software & Design</span>
            </div>
          </div>
          <div className="about-copy">
            <p>
              Before software, there was music. As a professional trumpet player
              and educator, I learned to listen closely, prepare carefully, and
              adapt in the moment.
            </p>
            <p>
              I perform with the Denver Jazz Orchestra, Metropolitan Jazz
              Orchestra, LTL Big Band, and Guerrilla Fanfare. Making dozens of
              musicians sound like one takes the same attention to communication
              that I bring to customers and collaborators.
            </p>
            <p>
              My background includes computer science at CU Denver, software
              engineering at Turing, and music degrees from New England
              Conservatory and the University of Northern Colorado.
            </p>
            <a
              className="text-link"
              href="https://www.linkedin.com/in/jskomal/"
            >
              More about my background on LinkedIn
            </a>
          </div>
        </section>
        <section
          className="toolkit section-shell"
          aria-labelledby="toolkit-title"
        >
          <p className="eyebrow" id="toolkit-title">
            The toolkit
          </p>
          <div>
            <p>
              <strong>Build</strong>TypeScript, JavaScript, React, Node.js,
              Python, Java, PHP, Rails
            </p>
            <p>
              <strong>Connect</strong>REST APIs, SQL, MySQL, SQLite, AWS S3, C /
              C++
            </p>
            <p>
              <strong>Deliver</strong>Git, Cypress, Vercel, Linux / Unix, Agile
            </p>
          </div>
        </section>
        <section className="contact-section section-shell" id="contact">
          <p className="eyebrow">Let’s connect</p>
          <h2>
            Have a technical challenge?
            <br />
            <span>Let’s start a conversation.</span>
          </h2>
          <p>
            Exploring software engineering, solutions engineering, and technical
            sales opportunities.
          </p>
          <a className="button primary" href="mailto:jskomal@gmail.com">
            Email Jordan
          </a>
        </section>
      </main>
      <footer className="site-footer section-shell">
        <span>© {new Date().getFullYear()} Jordan Skomal</span>
        <span>Software. People. A little jazz.</span>
        <div>
          <a href="https://github.com/jskomal">GitHub</a>
          <a href="https://www.linkedin.com/in/jskomal/">LinkedIn</a>
          <a href="mailto:jskomal@gmail.com">Email</a>
        </div>
      </footer>
    </>
  );
}

export default App;
