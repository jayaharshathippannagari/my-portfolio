import { useState } from 'react';
import { education, experience, profile, projects, skills } from './data';

function Icon({ name, size = 18 }) {
  const paths = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    code: <><path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16" /></>,
    database: <><ellipse cx="12" cy="5" rx="7" ry="3" /><path d="M5 5v14c0 1.7 3.1 3 7 3s7-1.3 7-3V5M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" /></>,
    download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5M12 15V3" /></>,
    external: <><path d="M13 5h6v6M19 5l-9 9" /><path d="M19 14v5H5V5h5" /></>,
    github: <><path d="M9 19c-4 1.5-4-2-5.5-2.5M14.5 22v-3.9a3.4 3.4 0 0 0-1-2.7c3.2-.4 6.5-1.6 6.5-7A5.5 5.5 0 0 0 18.5 4.6 5.1 5.1 0 0 0 18.4.8S17.2.4 14.5 2a13.4 13.4 0 0 0-7 0C4.8.4 3.6.8 3.6.8a5.1 5.1 0 0 0-.1 3.8A5.5 5.5 0 0 0 2 8.4c0 5.4 3.3 6.6 6.5 7a3.4 3.4 0 0 0-1 2.7V22" /></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5" /></>,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    moon: <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>,
    tool: <><path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4L14 12l-2-2 2.7-3.7Z" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

const navigation = [
  ['Home', 'top'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Experience', 'experience'],
  ['Projects', 'projects'],
  ['Education', 'education'],
  ['Contact', 'contact'],
];

function Header({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="container nav">
        <a className="brand" href="#top" onClick={close} aria-label={`${profile.name}, home`}>
          <span className="brand-mark">J<span>.</span></span>
          <span>{profile.name}<span className="brand-dot">.</span></span>
        </a>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="navigation" aria-label={open ? 'Close navigation' : 'Open navigation'}>
          <Icon name="menu" size={22} />
        </button>
        <nav id="navigation" className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          {navigation.map(([label, id]) => <a key={id} href={`#${id}`} onClick={close}>{label}</a>)}
          {profile.resume
            ? <a className="nav-resume" href={profile.resume} download>Download Resume <Icon name="download" size={15} /></a>
            : <span className="nav-resume unavailable" title="Add your resume file to enable this link">Download Resume</span>}
          <button className="theme-toggle" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17} />
          </button>
        </nav>
      </div>
    </header>
  );
}

function SectionHeading({ label, title, description }) {
  return (
    <div className="section-heading">
      <div><div className="section-label">{label}</div><h2>{title}</h2></div>
      {description && <p>{description}</p>}
    </div>
  );
}

function EmptySection({ children }) {
  return <div className="empty-note">{children}</div>;
}

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme') || 'dark';
    } catch {
      return 'dark';
    }
  });
  const [formMessage, setFormMessage] = useState('');

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    try {
      localStorage.setItem('portfolio-theme', nextTheme);
    } catch {
      // The selected theme still applies for this visit when storage is unavailable.
    }
  };

  const sendMessage = (event) => {
    event.preventDefault();
    if (!profile.email) {
      setFormMessage('Email contact is not configured yet.');
      return;
    }
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.get('name')}`);
    const body = encodeURIComponent(`Name: ${form.get('name')}\nEmail: ${form.get('email')}\n\n${form.get('message')}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setFormMessage('Your email app will open with your message.');
  };

  return (
    <div className="app" data-theme={theme}>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main id="top">
        <section className="hero container" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> JAVA BACKEND DEVELOPER</div>
            <h1 id="hero-title">Hi, I’m<br /><span className="hero-name">{profile.name}</span><br /><em>I build</em> reliable<br />backend systems<span className="accent">.</span></h1>
            <p className="hero-description">I am a Java Backend Developer passionate about building scalable, efficient, and maintainable applications using Java, Spring Boot, REST APIs, Hibernate, and relational databases.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">View Projects <Icon name="arrow" size={17} /></a>
              {profile.resume
                ? <a className="button button-outline" href={profile.resume} download><Icon name="download" size={17} /> Download Resume</a>
                : <span className="button button-outline unavailable" title="Add your resume file to enable downloading"><Icon name="download" size={17} /> Resume not added</span>}
            </div>
            <div className="social-links">
              <a href={profile.github} target="_blank" rel="noreferrer"><Icon name="github" /> GitHub <Icon name="external" size={14} /></a>
              {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" /> LinkedIn <Icon name="external" size={14} /></a>}
            </div>
          </div>
          <div className="hero-visual">
            <div className="portrait-frame">
              <div className="portrait-fallback" aria-hidden="true"><span>J<span>.</span></span><small>JAVA · SPRING · APIs</small></div>
              <img src={profile.photo} alt={`${profile.name}, Java Backend Developer`} onError={(event) => { event.currentTarget.style.display = 'none'; }} />
              <div className="portrait-caption"><span className="availability-dot" /> Open to meaningful opportunities</div>
            </div>
            <div className="hero-note"><span className="note-bracket">{'{ }'}</span><span>Thoughtful code.<br /><strong>Reliable systems.</strong></span></div>
          </div>
          <a className="hero-scroll" href="#about"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /></a>
        </section>

        <section className="section-pad about-section" id="about">
          <div className="container about-layout">
            <div><div className="section-label">ABOUT ME</div><h2>Curious by nature.<br /><em>Backend by choice.</em></h2></div>
            <div className="about-content">
              <p>I’m a Java Backend Developer with 1–2 years of experience and a focus on building practical, maintainable applications. I enjoy solving problems by breaking them down and shaping clear, dependable backend solutions.</p>
              <p>My interests include API design, data persistence, and growing my understanding of scalable systems. I’m looking to contribute to a collaborative engineering team while continuing to deepen my backend expertise.</p>
              <div className="about-facts"><span><Icon name="pin" size={17} /> {profile.location}</span><span><Icon name="code" size={17} /> Java &amp; Spring</span></div>
            </div>
          </div>
        </section>

        <section className="section-pad" id="skills">
          <div className="container">
            <SectionHeading label="TECHNICAL SKILLS" title={<>Tools for building <em>well.</em></>} description="A focused set of technologies used across my backend projects." />
            <div className="skills-grid">
              {skills.map((skill, index) => <article className="skill-card" key={skill.name}>
                <div className="skill-icon"><Icon name={['code', 'layers', 'database', 'tool', 'code'][index] || 'tool'} size={22} /></div>
                <h3>{skill.name}</h3>
                <div className="skill-tags">{skill.items.map(item => <span key={item}>{item}</span>)}</div>
              </article>)}
            </div>
          </div>
        </section>

        <section className="section-pad muted-section" id="experience">
          <div className="container">
            <SectionHeading label="PROFESSIONAL EXPERIENCE" title={<>Experience &amp; <em>growth.</em></>} description="Professional history and responsibilities, based on the details available." />
            {experience.length
              ? <div className="timeline">{experience.map((job) => <article className="timeline-item" key={`${job.company}-${job.duration}`}>
                <span className="timeline-marker" /><div className="timeline-heading"><div><h3>{job.role}</h3><p className="timeline-company">{job.company}{job.employmentType && ` · ${job.employmentType}`}{job.location && ` · ${job.location}`}</p></div><span className="timeline-date">{job.duration}</span></div>
                {job.responsibilities?.length > 0 && <ul>{job.responsibilities.map(item => <li key={item}>{item}</li>)}</ul>}
                {job.technologies?.length > 0 && <div className="project-tags">{job.technologies.map(item => <span key={item}>{item}</span>)}</div>}
              </article>)}</div>
              : <EmptySection>Experience details aren’t available yet. Add verified role, company, dates, and responsibilities in <code>src/data.js</code>.</EmptySection>}
          </div>
        </section>

        <section className="section-pad" id="projects">
          <div className="container">
            <SectionHeading label="SELECTED PROJECTS" title={<>Learning by <em>building.</em></>} description="A few backend projects and ideas, with repository links where available." />
            <div className="project-grid">
              {projects.map((project, index) => <article className="project-card" key={project.title}>
                <div className={`project-art project-art-${index % 3}`}>
                  <div className="project-art-top"><span>{project.category}</span><Icon name={index === 1 ? 'database' : 'layers'} size={20} /></div>
                  <div className="project-illustration"><span className="illustration-box"><Icon name={index === 1 ? 'database' : 'code'} size={30} /></span><span className="illustration-link" /><span className="illustration-box small"><Icon name="database" size={21} /></span></div>
                  <span className={`project-status ${project.statusType || ''}`}>{project.status}</span>
                </div>
                <div className="project-info">
                  <h3>{project.title}</h3><p>{project.description}</p>
                  {project.features?.length > 0 && <ul className="project-features">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>}
                  <div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                  <div className="project-actions">
                    {project.url && <a href={project.url} target="_blank" rel="noreferrer">GitHub <Icon name="external" size={15} /></a>}
                    {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <Icon name="external" size={15} /></a>}
                  </div>
                </div>
              </article>)}
            </div>
          </div>
        </section>

        <section className="section-pad muted-section" id="education">
          <div className="container">
            <SectionHeading label="EDUCATION & CERTIFICATIONS" title={<>Learning is <em>ongoing.</em></>} description="Academic background, from undergraduate study through secondary school." />
            {education.length
              ? <div className="education-grid">{education.map(item => <article className="education-card" key={`${item.institution}-${item.degree}`}><span className="education-year">{item.year}</span><h3>{item.degree}</h3><p>{item.institution}</p>{item.specialization && <span>{item.specialization}</span>}<div className="education-meta">{item.location && <span>{item.location}</span>}{item.result && <span>{item.result}</span>}</div></article>)}</div>
              : <EmptySection>Education and certification details haven’t been added yet.</EmptySection>}
          </div>
        </section>

        <section className="section-pad contact-section" id="contact">
          <div className="container">
            <SectionHeading label="GET IN TOUCH" title={<>Let’s talk about <em>good work.</em></>} description="Have an opportunity or want to talk backend development? Send a message." />
            <div className="contact-layout">
              <div className="contact-details">
                {profile.email && <a href={`mailto:${profile.email}`}><span className="contact-icon"><Icon name="mail" /></span><span><small>EMAIL</small>{profile.email}</span></a>}
                {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer"><span className="contact-icon"><Icon name="linkedin" /></span><span><small>LINKEDIN</small>Connect with me</span></a>}
                <a href={profile.github} target="_blank" rel="noreferrer"><span className="contact-icon"><Icon name="github" /></span><span><small>GITHUB</small>Explore my repositories</span></a>
                <div className="contact-location"><span className="contact-icon"><Icon name="pin" /></span><span><small>LOCATION</small>{profile.location}</span></div>
              </div>
              <form className="contact-form" onSubmit={sendMessage}>
                <label>Name<input name="name" type="text" autoComplete="name" placeholder="Your name" required /></label>
                <label>Email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
                <label>Message<textarea name="message" rows="4" placeholder="How can I help?" required /></label>
                <button className="button button-primary" type="submit">Send Message <Icon name="arrow" size={17} /></button>
                <p className="form-message" aria-live="polite">{formMessage}</p>
              </form>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer"><div className="container footer-content">
        <span>© {new Date().getFullYear()} {profile.name}. Built with care.</span>
        <span>JAVA BACKEND DEVELOPER <span className="footer-dot">✳</span> {profile.location.toUpperCase()}</span>
        <a href="#top">Back to top ↑</a>
      </div></footer>
    </div>
  );
}

export default App;
