import React, { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router';
import ContactForm from './ContactForm.jsx';
import { portfolio as p } from './data/portfolio.js';
import './portfolio.css';

const navigation = [
  ['About', '/#about'], ['Experience', '/#experience'], ['Work', '/#projects'],
  ['Coding', '/#coding'], ['Quotes', '/quotes'], ['Contact', '/#contact']
];

function Header() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark');
  const toggle = useRef(null);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.key]);

  useEffect(() => {
    const theme = dark ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = dark ? '#101012' : '#f9faf5';
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // The toggle still works when browser storage is blocked.
    }
  }, [dark]);

  function closeOnEscape(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false);
      toggle.current.focus();
    }
  }

  return (
    <header className="topbar" onKeyDown={closeOnEscape}>
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="SNA home">NZ</Link>
        <button className="menu-toggle button" type="button" ref={toggle}
          aria-expanded={open} aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(value => !value)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={open ? 'is-open' : ''} aria-label="Main navigation">
          {navigation.map(([label, to]) => to === '/quotes' ? (
            <NavLink key={to} to={to} onClick={() => setOpen(false)}>{label}</NavLink>
          ) : (
            <Link key={to} to={to} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <button className="button theme-toggle" type="button" aria-pressed={dark} onClick={() => setDark(value => !value)}>
            <span className="theme-indicator" aria-hidden="true" /> Dark mode
          </button>
        </nav>
      </div>
    </header>
  );
}

function SocialLinks() {
  return (
    <div className="social-links" aria-label="Social profiles">
      <a href={p.github}>GitHub <span aria-hidden="true">↗</span></a>
      <a href={p.linkedin}>LinkedIn <span aria-hidden="true">↗</span></a>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div className="hero-copy">
          <h1 id="hero-title">{p.name}</h1>
          <p className="hero-intro">{p.intro}</p>
          <p className="hero-availability">{p.availability}</p>
          <div className="actions">
            <a className="button primary" href={p.resume} download>Resume (PDF)</a>
            <Link className="button" to="/#contact">Contact me</Link>
          </div>
          <SocialLinks />
        </div>
        <figure className="hero-photo">
          <img src={p.heroPhoto.src} alt={p.heroPhoto.alt} width="960" height="720" fetchPriority="high" />
          {p.heroPhoto.caption && <figcaption>{p.heroPhoto.caption}</figcaption>}
        </figure>
      </div>
    </section>
  );
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="section" tabIndex={-1} aria-labelledby={id + '-title'}>
      <h2 id={id + '-title'}>{title}</h2>
      {children}
    </section>
  );
}

function Disclosure({ title, subtitle, children }) {
  return (
    <details className="disclosure">
      <summary><strong>{title}</strong><span>{subtitle}</span></summary>
      <div className="disclosure-body">{children}</div>
    </details>
  );
}

function About() {
  return (
    <Section id="about" title="About">
      <div className="about-grid">
        <div className="about-sidebar">
          <figure className="about-photo">
            <img src={p.aboutPhoto.src} alt={p.aboutPhoto.alt} width="720" height="960" loading="lazy" />
            {p.aboutPhoto.caption && <figcaption>{p.aboutPhoto.caption}</figcaption>}
          </figure>
          <Education />
        </div>
        <div>
          <div className="about-copy">
            <h3>{p.aboutHeading}</h3>
            {p.about.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="tools">
            <h3>Tools I use</h3>
            <dl className="tools-list">{p.skills.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
            <h3>Currently Learning</h3>
            <p>{p.learning.join(', ')}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Education() {
  return (
    <section className="education" id="education" tabIndex={-1} aria-labelledby="education-title">
      <h3 id="education-title">Education</h3>
      <p className="degree">{p.degree}</p>
      <p>{p.college}</p>
      <p className="muted">{p.years} · CGPA {p.cgpa}</p>
      <dl className="list-rows">
        {p.results.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
    </section>
  );
}

function Contact() {
  return (
    <Section id="contact" title="Contact">
      <div className="contact-grid">
        <div><p>Send me a message here or reach me on LinkedIn. Include your email so I can reply.</p><SocialLinks /></div>
        <ContactForm />
      </div>
    </Section>
  );
}

function PortfolioPage() {
  return (
    <>
      <Hero />
      <div className="content">
        <About />
        <Section id="experience" title="Experience">
          {p.experience.map(([role, org, detail]) => detail ? (
            <Disclosure key={role} title={role} subtitle={org}><p>{detail}</p></Disclosure>
          ) : (
            <div className="static-row" key={role}><strong>{role}</strong><span>{org}</span></div>
          ))}
        </Section>
        <Section id="projects" title="Projects">
          {p.projects.map(project => (
            <Disclosure key={project.name} title={project.name} subtitle={project.date + ' · ' + project.stack.join(' · ')}>
              <p>{project.summary}</p>
              {project.url && (
                <div className="project-links">
                  <a href={project.url} aria-label={'GitHub repository for ' + project.name}>GitHub ↗</a>
                  {project.demo && <a href={project.demo} aria-label={'Live demo of ' + project.name}>Live demo ↗</a>}
                </div>
              )}
              {project.sourceNote && <small className="source-note">{project.sourceNote}</small>}
              <p>{project.description}</p>
              {project.engineering && <ul>{project.engineering.map(note => <li key={note}>{note}</li>)}</ul>}
            </Disclosure>
          ))}
        </Section>
        <Section id="coding" title="Coding Profiles">
          <ul className="profile-list">{p.profiles.map(([label, handle, url]) => (
            <li key={label}><a href={url}><strong>{label}</strong> <span>{handle} ↗</span></a></li>
          ))}</ul>
        </Section>
        <Section id="achievements" title="Achievements">
          <dl className="list-rows">{p.achievements.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}</dl>
        </Section>
        <Section id="competitions" title="Hackathons & Competitions">
          {p.competitions.map(([name, result, detail]) => (
            <Disclosure key={name} title={name} subtitle={result}><p>{detail}</p></Disclosure>
          ))}
        </Section>
        <Section id="certifications" title="Certifications">
          <dl className="list-rows">{p.certifications.map(([title, issuer]) => (
            <div key={title}><dt>{title}</dt><dd>{issuer}</dd></div>
          ))}</dl>
        </Section>
        <Contact />
      </div>
    </>
  );
}

function QuotesPage() {
  return (
    <div className="content quotes">
      <h1>Quotes</h1>
      {p.quotes.map(({ text, author }) => (
        <figure key={text}><blockquote>“{text}”</blockquote><figcaption>{author}</figcaption></figure>
      ))}
      <Link to="/">← Back to portfolio</Link>
    </div>
  );
}

function Site() {
  const location = useLocation();
  const main = useRef(null);

  useEffect(() => {
    document.title = location.pathname === '/quotes' ? 'Quotes | ' + p.name : p.name;
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
      if (location.key !== 'default') main.current.focus({ preventScroll: true });
    }
  }, [location]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} ref={main}>
        <Routes>
          <Route path="/" element={<PortfolioPage />} />
          <Route path="/quotes" element={<QuotesPage />} />
          <Route path="*" element={<div className="content quotes"><h1>Page not found</h1><Link to="/">Back to portfolio</Link></div>} />
        </Routes>
      </main>
      <footer className="footer">
        <div className="content footer-inner">
          <div className="footer-identity">
            <span>© {new Date().getFullYear()} {p.name}</span>
            <span>{p.location}</span>
          </div>
          <Link to="/">Back to top <span aria-hidden="true">↑</span></Link>
        </div>
      </footer>
    </>
  );
}

export default function App() {
  return <BrowserRouter><Site /></BrowserRouter>;
}
