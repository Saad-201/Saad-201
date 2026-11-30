const projects = [
  {
    number: "01",
    category: "WEB APPLICATION",
    title: "AI Interview Platform",
    description:
      "A web application designed to support recruitment and candidate evaluation through AI-powered interview workflows. My project work focused on responsive administrative dashboards and tenant and company management interfaces.",
    stack: ["Next.js 14", "React", "JavaScript / TypeScript", "Tailwind CSS", "Node.js", "Socket.IO"],
    link: "https://github.com/Saad-201/ai-interview-frontend",
    featured: true,
    visual: "interview"
  },
  {
    number: "02",
    category: "MOBILE APPLICATION",
    title: "Workout Planner",
    description:
      "A cross-platform fitness application that helps users organize workout routines, with authentication and data-driven app features.",
    stack: ["Flutter", "Dart", "Firebase Authentication", "REST APIs", "Provider"],
    link: "https://github.com/Saad-201/workout-planner",
    visual: "fitness"
  },
  {
    number: "03",
    category: "iOS APPLICATION",
    title: "BMI Calculator",
    description:
      "A native iOS application that calculates Body Mass Index from user-provided height and weight and presents the corresponding BMI category.",
    stack: ["Swift", "Xcode", "UIKit", "SwiftUI", "Auto Layout"],
    link: "https://github.com/Saad-201/BMI-Calculator-IOS",
    visual: "bmi"
  },
  {
    number: "04",
    category: "iOS APPLICATION",
    title: "Xylophone",
    description:
      "An interactive iOS application with seven sound tiles, allowing users to play different musical notes.",
    stack: ["Swift", "Xcode", "UIKit", "SwiftUI", "AV Foundation"],
    link: "https://github.com/Saad-201/Xylophone-App",
    visual: "music"
  }
];

const skills = [
  { group: "Web", items: ["Next.js", "React", "JavaScript", "TypeScript", "HTML", "CSS", "Bootstrap", "Tailwind CSS", "Node.js", "Socket.IO"] },
  { group: "Mobile", items: ["Flutter", "Dart", "Swift", "UIKit", "SwiftUI", "Xcode"] },
  { group: "Tools & APIs", items: ["Git", "GitHub", "Firebase Authentication", "REST APIs"] }
];

export default function Home() {
  return (
    <main>
      <nav className="nav shell">
        <a className="brand" href="#top"><span className="brand-mark">S.</span> SAAD SHALLAN</a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact" className="nav-cta">Let's talk <span>↗</span></a>
        </div>
      </nav>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> OPEN TO JUNIOR SOFTWARE OPPORTUNITIES</div>
          <h1>Building thoughtful<br /><span>digital experiences.</span></h1>
          <p className="hero-lede">I'm Saad, a software developer and Electronics & Communication Engineering graduate interested in building useful web and mobile applications.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <span>↘</span></a>
            <a className="button button-ghost" href="mailto:saad.shallan201@gmail.com">Get in touch <span>↗</span></a>
          </div>
          <div className="hero-meta"><span>BASED IN EGYPT</span><i /> <span>WEB & MOBILE DEVELOPMENT</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract geometric portfolio illustration">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="art-glow" />
          <div className="code-card">
            <div className="code-top"><span /><span /><span /><b>developer.js</b></div>
            <div className="code-lines">
              <p><em>const</em> developer = {"{"}</p>
              <p className="indent">name: <strong>'Saad Shallan'</strong>,</p>
              <p className="indent">focus: <strong>'Web & Mobile'</strong>,</p>
              <p className="indent">mindset: <strong>'Always learning'</strong></p>
              <p>{"}"};</p>
              <p className="code-spacer"><em>developer</em>.build();</p>
            </div>
          </div>
          <div className="floating-chip chip-one">{"{ }"} <span>Clean code</span></div>
          <div className="floating-chip chip-two">✳ <span>Curiosity first</span></div>
          <div className="hero-index">01 <span> / 04</span></div>
        </div>
      </section>

      <div className="ticker"><div className="ticker-track"><span>SOFTWARE DEVELOPMENT</span><b>✳</b><span>WEB APPLICATIONS</span><b>✳</b><span>MOBILE EXPERIENCES</span><b>✳</b><span>CONTINUOUS LEARNING</span><b>✳</b><span>SOFTWARE DEVELOPMENT</span><b>✳</b><span>WEB APPLICATIONS</span></div></div>

      <section className="section shell about-section" id="about">
        <div className="section-label"><span>01</span> / ABOUT ME</div>
        <div className="about-grid">
          <h2>Engineering mindset.<br /><span>Developer curiosity.</span></h2>
          <div className="about-copy">
            <p className="large-copy">I enjoy turning ideas into practical software — from responsive web interfaces to cross-platform and native mobile applications.</p>
            <p>I graduated with a Bachelor's degree in Engineering, specializing in Electronics and Communication. My experience includes a software engineering internship, technical support for a customer-facing chatbot, and independent application projects across web and mobile technologies.</p>
            <a className="text-link" href="https://www.linkedin.com/in/saad-shallan-b3a330315/" target="_blank" rel="noreferrer">More about me on LinkedIn <span>↗</span></a>
          </div>
        </div>
      </section>

      <section className="section experience-section" id="experience">
        <div className="shell">
          <div className="section-label"><span>02</span> / EXPERIENCE</div>
          <h2 className="section-heading">Where I've <span>contributed.</span></h2>
          <div className="experience-list">
            <article className="experience-item">
              <div className="experience-date">4 MONTHS</div>
              <div><h3>Software Engineer Intern</h3><p className="company">ACMESAICO-IES</p><p>Developed and maintained responsive web pages using HTML, CSS, JavaScript, Bootstrap, Node.js and Next.js. Collaborated with designers, senior developers and QA to improve product features and resolve issues.</p></div>
              <span className="experience-arrow">↗</span>
            </article>
            <article className="experience-item">
              <div className="experience-date">PROFESSIONAL EXPERIENCE</div>
              <div><h3>Technical Support</h3><p className="company">Transcom · Supporting TUI</p><p>Supported the development and maintenance of the TUI agency chatbot, assisting with AI-driven features intended to improve customer experience.</p></div>
              <span className="experience-arrow">↗</span>
            </article>
          </div>
        </div>
      </section>

      <section className="section shell projects-section" id="projects">
        <div className="section-label"><span>03</span> / SELECTED PROJECTS</div>
        <div className="projects-heading"><h2 className="section-heading">A few things I've <span>built.</span></h2><p>Personal and collaborative work across web and mobile development.</p></div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className={`project-card ${project.featured ? "project-featured" : ""}`} key={project.number}>
              <div className={`project-visual visual-${project.visual}`}>
                {project.visual === "interview" && <div className="mock-window"><div className="mock-bar"><span /><span /><span /></div><div className="mock-content"><div className="mock-sidebar"><i /><i /><i /><i /></div><div className="mock-main"><b>Dashboard overview</b><div className="mock-stats"><i /><i /><i /></div><div className="mock-chart"><span /><span /><span /><span /><span /><span /><span /></div><div className="mock-row" /></div></div></div>}
                {project.visual === "fitness" && <div className="phone-art"><div className="phone-notch" /><small>YOUR FITNESS</small><b>Stay<br />consistent.</b><div className="phone-circle">✳</div><div className="phone-bottom">WEEKLY PLAN <span>→</span></div></div>}
                {project.visual === "bmi" && <div className="bmi-art"><span className="bmi-kicker">HEALTH / TRACKER</span><strong>22.4</strong><span className="bmi-line" /><span className="bmi-caption">BODY MASS INDEX</span></div>}
                {project.visual === "music" && <div className="music-art"><span>♪</span><span>♫</span><span>♪</span><span>♫</span><span>♪</span><span>♫</span><span>♪</span></div>}
                <span className="project-number">{project.number}</span>
              </div>
              <div className="project-info">
                <div className="project-category">{project.category}</div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                <a className="project-link" href={project.link} target="_blank" rel="noreferrer">View project source <span>↗</span></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section skills-section">
        <div className="shell">
          <div className="section-label"><span>04</span> / TOOLKIT</div>
          <h2 className="section-heading">Tools I work <span>with.</span></h2>
          <div className="skills-grid">
            {skills.map((skill) => <div className="skill-group" key={skill.group}><h3>{skill.group}</h3><div className="tag-list">{skill.items.map((item) => <span key={item}>{item}</span>)}</div></div>)}
          </div>
        </div>
      </section>

      <footer className="footer" id="contact">
        <div className="shell">
          <div className="section-label"><span>05</span> / CONTACT</div>
          <div className="footer-main"><h2>Have a project<br />in <span>mind?</span></h2><a className="contact-button" href="mailto:saad.shallan201@gmail.com">Let's connect <span>↗</span></a></div>
          <div className="contact-details">
            <a href="tel:+201023616207"><span>PHONE</span>+201023616207</a>
            <a href="mailto:saad.shallan201@gmail.com"><span>EMAIL</span>saad.shallan201@gmail.com</a>
          </div>
          <div className="footer-bottom"><a className="brand" href="#top"><span className="brand-mark">S.</span> SAAD SHALLAN</a><span>© {new Date().getFullYear()} SAAD SHALLAN</span><div><a href="https://www.linkedin.com/in/saad-shallan-b3a330315/" target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href="https://github.com/Saad-201" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="mailto:saad.shallan201@gmail.com">EMAIL ↗</a></div></div>
        </div>
      </footer>
    </main>
  );
}
