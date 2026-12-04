
import profilePhoto from './assets/lourdwin-profile.webp';
import React from 'react';
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Code2,
  Database,
  BrainCircuit,
  Globe2,
  ExternalLink
} from 'lucide-react';

const projects = [
  {
    number: '01',
    title: 'Panda Photography & Videography Web System',
    type: 'Full-stack web application',
    description: 'A photography and videography management platform with package management, gallery handling, booking modules and an admin dashboard.',
    stack: ['Java', 'JSP', 'Servlets', 'HTML', 'CSS', 'JavaScript', 'MVC'],
    accent: 'violet'
  },
  {
    number: '02',
    title: 'Hotel Room Reservation System for Weddings',
    type: 'Web application',
    description: 'A wedding-focused hotel reservation system featuring room bookings, hall reservations, calendar scheduling and administration workflows.',
    stack: ['Java', 'JSP', 'Servlets', 'MySQL', 'MVC'],
    accent: 'blue'
  },
  {
    number: '03',
    title: 'Vet Care Management System',
    type: 'Web application',
    description: 'A veterinary clinic management system for appointments, pet records and doctor management, with secure authentication and role-based access.',
    stack: ['PHP', 'Laravel', 'MySQL', 'MVC'],
    accent: 'mint'
  },
  {
    number: '04',
    title: 'Smart Home Voice Control System',
    type: 'IoT automation project',
    description: 'A voice-controlled home automation prototype integrating voice recognition and relay modules to operate lights, fans and other appliances.',
    stack: ['ESP32', 'Embedded C', 'Arduino IDE', 'IoT'],
    accent: 'orange'
  },
  {
    number: '05',
    title: 'RideLink — Fare & Payment Service',
    type: 'Microservices project',
    description: 'Developed the Fare & Payment Service for a microservices-based application using Spring Boot and MongoDB.',
    stack: ['Spring Boot', 'Java', 'MongoDB', 'REST APIs'],
    accent: 'blue'
  },
  {
    number: '06',
    title: 'Animal Clinic Management System',
    type: 'Academic project',
    description: 'Contributed to role management for an animal clinic management application.',
    stack: ['Web Development', 'Role Management'],
    accent: 'mint'
  }
];

const skillGroups = [
  {
    icon: Code2,
    title: 'Development',
    items: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'Spring Boot', 'Java', 'Python', 'PHP', 'Laravel', 'HTML5', 'CSS3']
  },
  {
    icon: Database,
    title: 'Backend & databases',
    items: ['REST APIs', 'JWT Authentication', 'MySQL', 'MongoDB', 'MVC Architecture', 'OOP', 'JUnit']
  },
  {
    icon: BrainCircuit,
    title: 'AI, ML & IoT',
    items: ['Machine Learning', 'CNN / EfficientNetB0', 'Grad-CAM', 'NumPy', 'Pandas', 'ESP32', 'Arduino']
  },
  {
    icon: Globe2,
    title: 'Tools & workflow',
    items: ['Git & GitHub', 'Postman', 'Agile / Scrum', 'Debugging', 'Unit Testing', 'Ubuntu / Linux']
  }
];

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

function App() {
  return (
    <div className="site-shell">

      <header className="topbar">
        <a className="brand" href="#home" aria-label="Lourdwin home">
          <span className="brand-mark">L</span>
          <span>lourdwin<span className="brand-dot">.</span></span>
        </a>

        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#certifications">Certifications</a>
          <a href="#education">Education</a>
        </nav>

        <a className="nav-cta" href="#contact">
          Let's talk <ArrowUpRight size={15} />
        </a>
      </header>

      <main>

        {/* HERO SECTION */}
        <section className="hero section-wrap" id="home">

          <div className="hero-copy">
            <div className="availability">
              <span className="pulse" />
              OPEN TO INTERNSHIP OPPORTUNITIES
            </div>

            <p className="hero-kicker">HELLO, I'M</p>

            <h1>
              Lourdwin<br />
              <span>Puvirajasingam.</span>
            </h1>

            <p className="hero-role">
              Software Engineering Undergraduate
              <span> · </span>
              Full-Stack Developer
            </p>

            <p className="hero-description">
              I build thoughtful digital experiences, reliable backend services
              and practical applications — combining clean code with a curiosity
              for emerging technology.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>

              <a className="button button-quiet" href="mailto:puvilourdwin@gmail.com">
                Get in touch <Mail size={16} />
              </a>
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/Lourdwin253"
                target="_blank"
                rel="noreferrer"
              >
                <Code2 size={17} /> GitHub
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
              >
                <span className="linkedin-icon">in</span> LinkedIn
              </a>

              <span>
                <MapPin size={16} /> Sri Lanka
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />

            <div className="visual-card">
              <div className="visual-top">
                <span>DEVELOPER PROFILE</span>
                <span className="visual-live">● LIVE</span>
              </div>

              <div className="avatar">
                <img
                  src={profilePhoto}
                  alt="Lourdwin Puvirajasingam"
                />
              </div>

              <h3>
                Building for<br />
                what's next.
              </h3>

              <p>Full-stack · Backend · AI/ML</p>

              <div className="visual-divider" />

              <div className="visual-stats">
                <div>
                  <strong>06</strong>
                  <small>PROJECTS</small>
                </div>
                <div>
                  <strong>04+</strong>
                  <small>TECH AREAS</small>
                </div>
                <div>
                  <strong>∞</strong>
                  <small>IDEAS</small>
                </div>
              </div>
            </div>

            <div className="floating-tag tag-react">
              <span>✳</span> React.js
            </div>

            <div className="floating-tag tag-spring">
              <span>⌘</span> Spring Boot
            </div>

            <div className="floating-tag tag-ai">
              <span>◈</span> AI / ML
            </div>

            <div className="visual-grid" />
          </div>

          <a className="scroll-cue" href="#about">
            <span /> SCROLL TO EXPLORE
          </a>
        </section>

        {/* ABOUT SECTION */}
        <section className="about section-wrap section-pad" id="about">
          <SectionHeading
            eyebrow="01 / ABOUT ME"
            title={<>Curious by nature.<br />Developer by choice.</>}
          />

          <div className="about-grid">
            <p className="about-lead">
              I'm a Software Engineering undergraduate at <strong>SLIIT</strong>,
              passionate about building useful software from the interface to
              the database.
            </p>

            <div className="about-details">
              <p>
                My experience spans full-stack web development, backend
                engineering, secure authentication, REST API development and
                AI-integrated applications. I enjoy collaborating in Agile
                teams, solving problems and learning technologies that help
                turn ideas into working products.
              </p>

              <div className="about-facts">
                <div><span>01</span><strong>Full-stack mindset</strong></div>
                <div><span>02</span><strong>Continuous learner</strong></div>
                <div><span>03</span><strong>Team collaborator</strong></div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section className="skills section-wrap section-pad" id="skills">
          <SectionHeading
            eyebrow="02 / TOOLKIT"
            title="My technical toolkit"
            subtitle="Technologies and concepts I use to design, build and improve software."
          />

          <div className="skill-grid">
            {skillGroups.map(({ icon: Icon, title, items }, index) => (
              <article className="skill-card" key={title}>
                <div className="skill-card-head">
                  <span className="skill-icon">
                    <Icon size={20} />
                  </span>
                  <span className="skill-index">0{index + 1}</span>
                </div>

                <h3>{title}</h3>

                <div className="skill-tags">
                  {items.map(item => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="extra-skills">
            <div>
              <span className="eyebrow">CORE CONCEPTS</span>
              <p>
                Object-Oriented Programming · Data Structures & Algorithms ·
                MVC Architecture · Agile/Scrum · Unit Testing (JUnit) ·
                Database Design · Backend Development · Responsive Design
                (Flexbox, Grid)
              </p>
            </div>

            <div>
              <span className="eyebrow">SOFT SKILLS</span>
              <p>
                Agile Leadership · Team Collaboration · Problem Solving ·
                Technical Communication · Learning Agility · Adaptability
              </p>
            </div>

            <div>
              <span className="eyebrow">LANGUAGES</span>
              <div className="language-tags">
                <span>Tamil</span>
                <span>German</span>
                <span>English</span>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="projects section-wrap section-pad" id="projects">
          <SectionHeading
            eyebrow="03 / SELECTED WORK"
            title="Projects I've worked on"
            subtitle="A selection of academic and personal work across web development, microservices and IoT."
          />

          <div className="project-list">
            {projects.map(project => (
              <article
                className={`project-card ${project.accent}`}
                key={project.number}
              >
                <div className="project-number">{project.number}</div>

                <div className="project-content">
                  <span className="project-type">{project.type}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="project-tags">
                    {project.stack.map(tag => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="project-arrow">
                  <ArrowUpRight size={22} />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CERTIFICATIONS SECTION */}
        <section
          className="certifications-section section-wrap section-pad"
          id="certifications"
        >
          <SectionHeading
            eyebrow="04 / CERTIFICATIONS"
            title="Learning beyond the classroom."
          />

          <div className="certification-list">
            <div>
              <strong>JavaScript (Basic) — HackerRank</strong>
              <span>DEC 2025</span>
            </div>

            <div>
              <strong>Java (Basic) — HackerRank</strong>
              <span>DEC 2025</span>
            </div>

            <div>
              <strong>Confirmation of Trial Day as an IT Specialist</strong>
              <span>SEP 2021</span>
            </div>

            <div>
              <strong>Multicheck® Aptitude Analysis Certificate (EBA)</strong>
              <span>JAN 2022</span>
            </div>

            <div>
              <strong>Interim Certificate — Canton of Bern</strong>
              <span>AUG 2021</span>
            </div>
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section className="education section-wrap section-pad" id="education">
          <SectionHeading
            eyebrow="05 / EDUCATION"
            title="Learning is a journey."
          />

          <div className="timeline">
            <div className="timeline-item">
              <span className="timeline-dot" />
              <div className="timeline-date">2024 — PRESENT</div>
              <div>
                <h3>BSc (Hons) in Information Technology</h3>
                <p className="timeline-place">
                  Sri Lanka Institute of Information Technology (SLIIT) ·
                  Faculty of Computing, Malabe
                </p>
                <p>Specialisation: Information Technology</p>
              </div>
            </div>

            <div className="timeline-item">
              <span className="timeline-dot" />
              <div className="timeline-date">SCHOOL EDUCATION</div>
              <div>
                <h3>St. John Bosco School & Vembadi Girls’ High School</h3>
                <p className="timeline-place">Jaffna, Sri Lanka</p>
                <p>Completed Advanced Level in Bio Technology.</p>
              </div>
            </div>

            <div className="timeline-item">
              <span className="timeline-dot" />
              <div className="timeline-date">VOCATIONAL EDUCATION</div>
              <div>
                <h3>Berufsbildungszentrum IDM · Oberwallis Valais</h3>
                <p className="timeline-place">Switzerland</p>
                <p>
                  BPI 2 Vocational Preparation Program and Retail Trade
                  Assistant specialising in Electronics (EBA).
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact section-wrap section-pad" id="contact">
          <div className="contact-panel">
            <div>
              <span className="eyebrow">06 / CONTACT</span>

              <h2>
                Have a project<br />
                in mind?
              </h2>

              <p>
                I'm always happy to connect, collaborate and explore new
                opportunities.
              </p>

              <a
                className="button button-primary"
                href="mailto:puvilourdwin@gmail.com"
              >
                Start a conversation <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="contact-links">
              <a href="mailto:puvilourdwin@gmail.com">
                <span><Mail size={18} /></span>
                <div>
                  <small>EMAIL</small>
                  <strong>puvilourdwin@gmail.com</strong>
                </div>
                <ExternalLink size={15} />
              </a>

              <a href="tel:+94773836235">
                <span><Phone size={18} /></span>
                <div>
                  <small>PHONE</small>
                  <strong>+94 77 383 6235</strong>
                </div>
                <ExternalLink size={15} />
              </a>

              <div className="contact-location">
                <span><MapPin size={18} /></span>
                <div>
                  <small>LOCATION</small>
                  <strong>Sri Lanka</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home">
          <span className="brand-mark">L</span>
          <span>lourdwin<span className="brand-dot">.</span></span>
        </a>

        <span>Designed & built with curiosity.</span>

        <span>
          © {new Date().getFullYear()} Lourdwin Puvirajasingam
        </span>
      </footer>

    </div>
  );
}

export default App;
