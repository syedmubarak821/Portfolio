const skills = [
  ["Programming", "Python, C#, SQL, Java"],
  ["Data Quality", "Validation, automated checks, quality metrics, error analysis"],
  ["Automotive", "ADAS, CAN, radar, stereo cameras, sensor-based perception"],
  ["Real-Time", ".NET, SignalR, TCP/IP, UDP, APIs, asynchronous communication"],
  ["Data", "Pandas, NumPy, SQL Server, MySQL, SQLite"],
  ["Testing", "PyTest, Selenium, API testing, integration & system validation"],
];

const experience = [
  {
    role: "Software Engineer II — Real-Time Systems & Integration",
    company: "Stingray Technologies",
    date: "Jun 2025 — May 2026",
    bullets: [
      "Validated data flows across 4+ integrated hardware/software subsystems.",
      "Built C#/.NET hardware-control modules with sub-50 ms response latency.",
      "Created reusable control abstractions that reduced development effort by ~30%.",
      "Built bidirectional TCP communication between Python processing modules and a C# backend.",
    ],
  },
  {
    role: "Software Engineer — Simulation Platform & Data Systems",
    company: "Stingray Technologies",
    date: "Jul 2023 — May 2025",
    bullets: [
      "Developed a real-time radar and signal simulation platform using C#, .NET, SignalR and SQL Server.",
      "Supported 5+ simultaneous simulation clients through distributed real-time communication.",
      "Reduced typical database response time from ~800 ms to under 200 ms.",
      "Built a UDP-based industrial data pipeline feeding a Unity 3D simulation environment.",
    ],
  },
];

const projects = [
  {
    name: "Autonomous Driving Label Quality Auditor",
    meta: "Python · Pandas · NumPy · OpenCV · SQLite · Streamlit · PyTest",
    body: "Automated quality pipeline for labeled autonomous-driving image datasets, designed to detect invalid boxes, missing annotations, duplicate labels, unknown classes, out-of-image coordinates and inconsistent class naming.",
    status: "In development",
  },
  {
    name: "OBD Voice Assist",
    meta: "Kotlin · Jetpack Compose · Bluetooth · OBD-II",
    body: "Vehicle-diagnostics application with real-time speed, RPM, coolant temperature and throttle-position visualization, plus vehicle-state alerts and multilingual voice notifications.",
    status: "Academic project",
  },
];

export default function Home() {
  return (
    <main>
      <header className="nav shell">
        <a className="brand" href="#top">MS.</a>
        <nav>
          <a href="#work">Work</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero shell" id="top">
        <div className="eyebrow">Automotive Software Engineering · Real-Time Systems · Data Quality</div>
        <h1>Engineering reliable software for <span>connected, data-driven vehicles.</span></h1>
        <p className="lede">I’m Syed Mubarak Shah, a software engineer and Master’s student in Automotive Software Engineering, focused on real-time systems, autonomous-driving data quality, validation tooling and system integration.</p>
        <div className="actions">
          <a className="button primary" href="#projects">View selected work</a>
          <a className="button" href="https://github.com/syedmubarak821" target="_blank">GitHub ↗</a>
          <a className="button" href="https://www.linkedin.com/in/syed-mubarak-shah/" target="_blank">LinkedIn ↗</a>
        </div>
        <div className="metrics">
          <div><strong>2.5+</strong><span>years software engineering</span></div>
          <div><strong>&lt;50 ms</strong><span>real-time control response</span></div>
          <div><strong>~75%</strong><span>DB response-time reduction</span></div>
          <div><strong>4+</strong><span>integrated subsystems validated</span></div>
        </div>
      </section>

      <section className="section shell" id="projects">
        <div className="sectionHead"><span>01</span><h2>Selected projects</h2></div>
        <div className="projectGrid">
          {projects.map((p, i) => (
            <article className="projectCard" key={p.name}>
              <div className="cardTop"><span className="index">0{i + 1}</span><span className="status">{p.status}</span></div>
              <h3>{p.name}</h3>
              <p>{p.body}</p>
              <div className="tech">{p.meta}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="section shell" id="work">
        <div className="sectionHead"><span>02</span><h2>Professional experience</h2></div>
        <div className="timeline">
          {experience.map((e) => (
            <article className="role" key={e.role}>
              <div className="roleMeta"><span>{e.date}</span><span>{e.company}</span></div>
              <div>
                <h3>{e.role}</h3>
                <ul>{e.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section shell" id="skills">
        <div className="sectionHead"><span>03</span><h2>Technical toolkit</h2></div>
        <div className="skillGrid">
          {skills.map(([title, body]) => <div className="skill" key={title}><h3>{title}</h3><p>{body}</p></div>)}
        </div>
      </section>

      <section className="section shell split">
        <div>
          <div className="sectionHead"><span>04</span><h2>Education</h2></div>
          <div className="edu">
            <p className="date">2026 — Present</p>
            <h3>Master’s in Automotive Software Engineering</h3>
            <p>Deggendorf Institute of Technology · Deggendorf, Bavaria, Germany</p>
            <p className="muted">ADAS · AI/ML · Software Architecture · Software Quality & Testing · Requirements Engineering · In-Car Android</p>
          </div>
          <div className="edu">
            <p className="date">Completed 2023</p>
            <h3>B.S. Software Engineering</h3>
            <p>FAST NUCES · Karachi, Pakistan</p>
          </div>
        </div>
        <aside className="availability">
          <p className="label">Currently</p>
          <h3>Based in Deggendorf, Bavaria.</h3>
          <p>Open to opportunities in Munich, Augsburg, Ingolstadt and Nuremberg.</p>
          <div className="line" />
          <p>English C1 · German A1 (actively learning)</p>
          <p>German student residence permit · work authorized</p>
        </aside>
      </section>

      <section className="contact shell" id="contact">
        <p className="eyebrow">Let’s build something reliable.</p>
        <h2>Interested in automotive software, data quality or real-time systems?</h2>
        <div className="actions">
          <a className="button primary" href="mailto:syedmubarak821@gmail.com">syedmubarak821@gmail.com</a>
          <a className="button" href="tel:+491706630562">+49 170 6630562</a>
        </div>
      </section>

      <footer className="footer shell">
        <span>© 2026 Syed Mubarak Shah</span>
        <span>Built for Vercel · Next.js</span>
      </footer>
    </main>
  );
}
