'use client';

import { useEffect, useState } from 'react';
import { EnquiryForm } from './components/EnquiryForm';

const navigation = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'proof', label: 'Proof of work' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

const projects = [
  { name: 'Devine Tarot Online', type: 'Digital platform · Wellness', status: 'LIVE', description: 'An online tarot experience and digital service platform.', url: 'https://thedivinetarotonline.com/' },
  { name: 'Kritvia Global Dashboard', type: 'SaaS · Business operations', status: 'IN DEVELOPMENT', description: 'A founder-led business systems concept bringing CRM, operations and finance into role-based workspaces.', url: 'https://github.com/smayankthakur/Kritvia-Global-Dashboard' },
  { name: 'BabyDocShop', type: 'E-commerce · Ireland', status: 'CLIENT ENGAGEMENT', description: 'Digital operations consulting supporting online commerce, inventory visibility and customer journeys.', url: 'https://babydoc-web.vercel.app/' },
  { name: 'HairDoc', type: 'Healthcare · Website', status: 'LIVE', description: 'A booking-focused healthcare website experience with clear service information and enquiry paths.', url: 'https://hairdoc.in/' },
  { name: 'PreVot Associates', type: 'Professional services', status: 'LIVE', description: 'A credibility-led professional services website focused on clarity and enquiries.', url: 'https://prevotassociates.com/' },
  { name: 'Global Corporate Tour', type: 'Corporate travel', status: 'LIVE', description: 'A corporate travel website and digital workflows supporting business enquiries.', url: 'https://globalcorporatetour.com/' },
  { name: 'Lexi-OS', type: 'EdTech · SaaS', status: 'IN DEVELOPMENT', description: 'A learning platform in development exploring curriculum navigation and adaptive practice.', url: 'https://lexi-os.vercel.app/' },
  { name: 'Sitelytc Digital', type: 'Digital studio', status: 'LIVE', description: 'A founder-led digital delivery studio connecting web engineering and business operations.', url: 'https://sitelytc.com/' },
  { name: 'Kovu The Tiger', type: 'Interactive experience', status: 'LIVE', description: 'An interactive brand and storytelling website.', url: 'https://shakti-the-tiger.vercel.app/' },
  { name: 'Dealzook', type: 'E-commerce · Marketplace', status: 'LIVE', description: 'A digital shopping and marketplace experience.', url: 'https://dealzook-web.vercel.app/' },
  { name: 'Ozuna Tortilla Factory', type: 'Food · Brand website', status: 'LIVE', description: 'A brand and product website for a tortilla manufacturer.', url: 'https://ozunatortillafactory.com/' },
];

const experience = [
  { date: '2018 — PRESENT · DIRECTOR / OPERATIONS LEAD SINCE SEP 2021', company: 'Sitelytc Digital Media', role: 'Founder / Director · Operations Lead', details: ['Own end-to-end delivery and operational responsibility for web and digital projects.', 'Build workflows, SOPs and documentation standards to reduce execution errors and rework.', 'Coordinate clients, designers, developers and external vendors.', 'Manage scope, delivery priorities, quality and client communication.'], url: 'https://sitelytc.com/' },
  { date: 'FEB 2024 — OCT 2025', company: 'The BabyDoc Group · Ireland', role: 'Freelance Digital Operations Consultant', details: ['Supported digital commerce operations and cross-functional delivery.', 'Contributed to inventory optimisation and abandoned-cart/email marketing initiatives.', 'Supported a business processing approximately €80,000 in monthly order value; this is business order value, not personal revenue.'], url: 'https://babydoc-web.vercel.app/' },
  { date: 'AUG 2023 — FEB 2024', company: 'CuringBusy', role: 'Freelance Web Developer / Delivery Executive', details: ['Delivered web development work while coordinating requirements, timelines and client communication.', 'Supported execution handoffs and delivery follow-through.'], url: 'https://curingbusy.com/' },
  { date: 'AUG 2021 — JUL 2023', company: 'Trendzup Media', role: 'Freelance Web Developer', details: ['Built and maintained client websites and e-commerce experiences.', 'Worked with WordPress, Shopify and responsive front-end implementation.'], url: 'https://www.trendzupmediac.com/' },
  { date: 'FEB 2020 — JUN 2021', company: 'SISDY Estylo Solutions LLP', role: 'Executive Assistant to CEO', details: ['Supported executive coordination, communication, documentation and day-to-day business operations.'] },
  { date: 'FEB 2017 — AUG 2019', company: 'Daftaar Workspaces', role: 'Community Relations Manager', details: ['Managed community-facing operations, member experience and coordination in a coworking environment.'] },
];

const skills = [
  ['Frontend & applications', 'Next.js · React · Responsive interfaces'],
  ['Backend development', 'Node.js · APIs · Server-side integrations'],
  ['CMS & commerce', 'WordPress · Shopify · E-commerce workflows'],
  ['Relational data', 'Supabase · PostgreSQL'],
  ['Cloud data services', 'Firebase · Cloud Firestore'],
  ['Deployment & email', 'Vercel · Render · Resend'],
];

const milestones = [
  ['2013', 'Completed Class 12 · CBSE', 'New Delhi, India'],
  ['2017', 'Community Relations Manager', 'Daftaar Workspaces'],
  ['2018', 'Founded Sitelytc Digital Media', 'Founder milestone'],
  ['2020', 'Executive Assistant to CEO', 'SISDY Estylo Solutions LLP'],
  ['2021', 'Web Developer → Director / Operations Lead', 'Trendzup Media · Sitelytc'],
  ['2023', 'Web Developer / Delivery Executive', 'CuringBusy'],
  ['2024', 'Digital Operations Consultant', 'The BabyDoc Group · Ireland'],
  ['2026', 'Building products and digital systems', 'Sitelytc · Kritvia'],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
    const updateActiveSection = () => {
      let current = 'about';
      navigation.forEach((item) => {
        const section = document.getElementById(item.id);
        if (section && section.getBoundingClientRect().top < 170) current = item.id;
      });
      setActiveSection(current);
    };
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    updateActiveSection();
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <a className="skip-link" href="#about">Skip to content</a>
      <div className="scroll-progress" aria-hidden="true" />
      <header className="header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="Mayank Thakur home">M<span>.</span>T<span className="slash">/</span></a>
          <button className="menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen} aria-controls="primary-navigation">{menuOpen ? '✕' : '☰'}</button>
          <nav id="primary-navigation" className={menuOpen ? 'nav-menu open' : 'nav-menu'} aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.id} className={activeSection === item.id ? 'active' : ''} href={'#' + item.id} onClick={closeMenu}>{item.label}</a>
            ))}
            <a href="/careers" onClick={closeMenu}>Careers</a>
            <a href="/work-with-me" onClick={closeMenu}>Work with me</a>
          </nav>
        </div>
      </header>

      <section className="hero section-wrap" id="top">
        <div className="hero-copy">
          <span className="eyebrow"><i /> TECHNICAL FOUNDER · FULL-STACK ENGINEERING · PRODUCT DELIVERY</span>
          <p className="micro">TECHNICAL FOUNDER / MAYANK THAKUR</p>
          <h1><span className="hero-title-line">Technical Founder</span><br /><em className="hero-title-line">Full-Stack Developer</em><span className="accent">.</span></h1>
          <p className="hero-intro">I build digital products, business platforms and web experiences — combining hands-on engineering with product thinking and founder-level delivery ownership. Through Sitelytc and Kritvia, I work across client projects and product development, from the first requirements to a working release.</p>
          <div className="hero-actions">
            <a className="button primary" href="/careers">For recruiters ↗</a>
            <a className="button secondary" href="/work-with-me">For clients ↗</a>
            <a className="underlink" href="/Mayank_Thakur_Technical_Lead_CV.pdf" download>Download CV ↓</a>
          </div>
          <div className="hero-meta"><span>NEW DELHI, INDIA · AVAILABLE FOR INTERNATIONAL OPPORTUNITIES</span><span>SCROLL TO EXPLORE ↓</span></div>
        </div>
        <div className="hero-art">
          <div className="portrait">
            <img src="/images/mayank-founder.png" alt="Mayank Thakur" />
            <div className="portrait-label"><small>THE PERSON BEHIND THE PIXELS</small><b>Mayank Thakur</b></div>
          </div>
          <div className="orbit one" />
          <div className="orbit two" />
          <div className="float-card">✳ Ideas into impact</div>
          <div className="float-card second">Currently building <b>AI × Web</b></div>
        </div>
      </section>

      <div className="ticker"><div>SOFTWARE ENGINEERING　✳　AI AUTOMATION　✳　DIGITAL PRODUCTS　✳　CREATIVE TECHNOLOGY　✳　TECHNICAL LEADERSHIP　✳　</div><div>SOFTWARE ENGINEERING　✳　AI AUTOMATION　✳　DIGITAL PRODUCTS　✳　CREATIVE TECHNOLOGY　✳　TECHNICAL LEADERSHIP　✳　</div></div>

      <section className="section-wrap section" id="about">
        <div className="kicker"><span>01 / ABOUT</span><span>THE SHORT VERSION</span></div>
        <div className="split">
          <h2>From idea<br />to working<br /><em>software.</em></h2>
          <div>
            <p className="large">I am a <b>Full-Stack Developer</b> working across web application development, e-commerce and digital product delivery.</p>
            <p>My hands-on stack includes Next.js and Node.js, with Supabase PostgreSQL and Firebase Firestore for data services. I also build with WordPress and Shopify, deploy applications through Render and Vercel, and integrate transactional email with Resend. As Director of Sitelytc Digital Media, I combine development with project ownership and team coordination.</p>
            <a className="underlink" href="https://sitelytc.com/" target="_blank" rel="noreferrer">Explore Sitelytc ↗</a>
          </div>
        </div>
        <div className="stats">
          <div><b>01</b><span>Full-stack application development</span></div>
          <div><b>02</b><span>CMS & e-commerce delivery</span></div>
          <div><b>03</b><span>Backend & database integration</span></div>
          <div><b>04</b><span>Production deployment & support</span></div>
        </div>
      </section>

      <section className="employment" id="experience">
        <div className="section-wrap">
          <div className="kicker"><span>02 / EXPERIENCE</span><span>OWNERSHIP · DELIVERY · LEADERSHIP</span></div>
          <div className="section-heading"><h2>Experience built<br /><em>through delivery.</em></h2><p>Professional roles, founder responsibilities and freelance engagements — with hands-on development and delivery ownership at the centre.</p></div>
          <div className="job-grid">
            {experience.map((job, index) => (
              <article className="job-card" key={job.company}>
                <div className="job-card-top"><small>{job.date}</small></div>
                <h3>{job.company}</h3>
                <b>{job.role}</b>
                <ul>{job.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                {job.url ? <a className="underlink" href={job.url} target="_blank" rel="noreferrer">Visit organisation ↗</a> : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="projects" id="projects">
        <div className="section-wrap">
          <div className="kicker"><span>03 / SELECTED PROJECTS</span><span>THOUGHT → BUILD → DELIVERY</span></div>
          <div className="section-heading"><h2>Websites, stores<br /><em>and digital products.</em></h2><div><p>A selection of client and founder-led work across websites, e-commerce and software products. Descriptions focus on confirmed work without inventing performance results.</p><a className="underlink" href="/case-studies">Explore detailed case studies ↗</a></div></div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.name}>
                <div className="project-top"><span>{String(index + 1).padStart(2, '0')}</span><span>{project.type}</span><span className="project-status">{project.status}</span></div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-actions"><a className="project-view-link" href={project.url} target="_blank" rel="noreferrer">VIEW PROJECT ↗</a><a className="project-view-link" href="/case-studies">CASE STUDIES ↗</a></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap section proof-section" id="proof">
        <div className="kicker"><span>04 / PROOF OF WORK</span><span>SHOW THE WORK · STATE THE SCOPE</span></div>
        <div className="section-heading">
          <h2>Credibility is<br /><em>built on evidence.</em></h2>
          <p>Explore public code, working projects and detailed case studies. I aim to be clear about what I built, the role I played and what is still being developed.</p>
        </div>
        <div className="proof-grid">
          <article className="proof-card">
            <span className="proof-index">01 / ENGINEERING</span>
            <h3>Public code & product thinking</h3>
            <p>Review selected repositories and product work to understand implementation choices, technical direction and how I approach building software.</p>
            <div className="proof-links">
              <a href="https://github.com/Smayankthakur" target="_blank" rel="noreferrer">Explore GitHub ↗</a>
              <a href="https://github.com/smayankthakur/Kritvia-Global-Dashboard" target="_blank" rel="noreferrer">Kritvia repository ↗</a>
            </div>
          </article>
          <article className="proof-card">
            <span className="proof-index">02 / DELIVERY</span>
            <h3>Live work & case studies</h3>
            <p>Visit selected websites and read the project case studies for context, responsibilities, approach and the boundaries of each engagement.</p>
            <div className="proof-links">
              <a href="/case-studies">Read case studies ↗</a>
              <a href="#projects">Browse selected projects ↓</a>
            </div>
          </article>
          <article className="proof-card">
            <span className="proof-index">03 / TRANSPARENCY</span>
            <h3>Clear scope, honest status</h3>
            <p>Client engagements, live websites and products in development are labelled separately. I don't present planned features as shipped work or client business results as personal revenue.</p>
            <div className="proof-links">
              <a href="/careers">Recruiter information ↗</a>
              <a href="/work-with-me">How I work with clients ↗</a>
            </div>
          </article>
        </div>
        <div className="proof-note"><span>MY DELIVERY PRINCIPLE</span><p>Clear requirements. Visible progress. Honest communication. A working handover.</p></div>
      </section>

      <section className="section-wrap section" id="skills">
        <div className="kicker"><span>05 / EXPERTISE</span><span>CRAFT MEETS CLARITY</span></div>
        <div className="section-heading"><h2>The tools behind<br /><em>the delivery.</em></h2><p>A focused view of the technologies and platforms used across application development, commerce, data and deployment.</p></div>
        <div className="expertise-grid">
          {skills.map((skill, index) => (
            <article key={skill[0]}><span>{String(index + 1).padStart(2, '0')}</span><h3>{skill[0]}</h3><p>{skill[1]}</p></article>
          ))}
        </div>
      </section>

      <section className="section-wrap section journey-section" id="journey">
        <div className="kicker"><span>06 / THE JOURNEY</span><span>ALWAYS IN PROGRESS</span></div>
        <h2 className="journey-title">Built through<br /><em>doing the work.</em></h2>
        <p className="journey-intro">A career timeline beginning with CBSE Class 12 completion in 2013, followed by professional roles, freelance engagements and founder milestones.</p>
        <div className="job-grid">
          {milestones.map((milestone) => (
            <article className="job-card" key={milestone[0] + milestone[1]}>
              <div className="job-card-top"><small>{milestone[0]}</small></div>
              <h3>{milestone[1]}</h3>
              <p>{milestone[2]}</p>
            </article>
          ))}
        </div>
      </section>

      <footer id="contact">
        <div className="section-wrap">
          <div className="kicker light"><span>07 / CONTACT</span><span>GOOD THINGS START WITH A HELLO</span></div>
          <div className="contact-layout">
            <div className="contact-intro">
              <div className="contact-heading-wrap">
                <span className="contact-overline">HAVE A GOOD IDEA?</span>
                <h2>Let’s build<br /><em>something meaningful.</em></h2>
                <p>Hiring for a full-stack role or planning a product build? Tell me what you’re working on and let’s find the right next step.</p>
                <div className="contact-cta-row">
                  <a className="contact-cta-primary" href="mailto:smayankthakur25@gmail.com?subject=Full-stack%20developer%20opportunity">Discuss a hiring opportunity ↗</a>
                  <a className="contact-cta-secondary" href="https://wa.me/917291849403" target="_blank" rel="noreferrer">Discuss a project on WhatsApp ↗</a>
                </div>
              </div>
              <div className="contact-grid">
                <a className="contact-primary" href="mailto:smayankthakur25@gmail.com">smayankthakur25@gmail.com</a>
                <a href="tel:+917291849403">+91 72918 49403</a>
                <a href="https://www.linkedin.com/in/mayank-thakur-438101138/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
                <a href="https://github.com/Smayankthakur" target="_blank" rel="noreferrer">GitHub ↗</a>
                <a href="https://sitelytc.com/" target="_blank" rel="noreferrer">Sitelytc.com ↗</a>
              </div>
            </div>
            <EnquiryForm kind='client' />
          </div>
          <div className="footer-bottom">
            <a className="brand" href="#top">M<span>.</span>T<span className="slash">/</span></a>
            <small>© {year} MAYANK THAKUR · MADE WITH INTENT</small>
            <a href="#top">BACK TO TOP ↑</a>
          </div>
        </div>
      </footer>

      <a className="floating-whatsapp" href="https://wa.me/917291849403" target="_blank" rel="noreferrer" aria-label="Chat with Mayank on WhatsApp"><span>Let's talk ↗</span></a>
    </main>
  );
}
