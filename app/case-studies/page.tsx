import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Selected Case Studies',
  description: 'Selected work across international e-commerce operations, business software and learning technology.',
  alternates: { canonical: '/case-studies' },
};

const cases = [
  {
    id: 'babydocshop', number: '01', label: 'INTERNATIONAL CLIENT ENGAGEMENT · IRELAND',
    title: 'BabyDoc Group', period: 'FEB 2024 — OCT 2025',
    role: 'Freelance Digital Operations Consultant via Sitelytc',
    summary: 'A freelance digital operations consulting engagement with an international e-commerce business.',
    context: 'The engagement focused on digital operations and coordination within an international e-commerce business.',
    challenge: 'Support clear operational coordination and delivery follow-through across a distributed e-commerce operation.',
    work: ['Provided freelance digital operations consulting during the engagement.','Supported coordination and follow-through across digital business operations.','Worked with the business team on operational priorities and delivery communication.'],
    stack: ['Digital operations consulting','E-commerce operations context','Cross-functional coordination','Delivery communication'],
    note: 'The public URL is the supplied storefront reference. The engagement described here was digital operations consulting, not ownership or development of the storefront.',
    image: 'https://image.thum.io/get/width/1400/crop/850/noanimate/https://babydoc-web.vercel.app/',
    live: 'https://babydoc-web.vercel.app/', repo: '',
  },
  {
    id: 'kritvia', number: '02', label: 'FOUNDER-LED BUSINESS SOFTWARE · PRODUCT',
    title: 'Kritvia Global Dashboard', period: 'PRODUCT DEVELOPMENT',
    role: 'Founder · Product direction and application development',
    summary: 'An execution-first business dashboard concept bringing CRM, operations and finance into one role-based system.',
    context: 'Kritvia is positioned as a business workspace that helps teams move from fragmented company information to visible work, accountable execution and clearer decisions.',
    challenge: 'Different business functions need role-appropriate views without losing a shared understanding of priorities, operations and financial signals.',
    work: ['Defined the product around connected CRM, operations and finance workflows.','Defined role-based workspace concepts for CEO, Manager, VA and Client roles.','Explored a light and dark theme direction for the product experience.','Outlined risk alerts and decision visibility as product goals.'],
    stack: ['Business dashboard','Role-based workspaces','CRM workflows','Operations','Finance visibility'],
    note: 'The supplied repository is private. This case study describes product direction and planned capabilities; it does not claim that every listed module is implemented or production-ready.',
    image: '',
    live: 'https://app.sitelytc.com/', repo: 'https://github.com/smayankthakur/Kritvia-Global-Dashboard',
  },
  {
    id: 'lexi-os', number: '03', label: 'FOUNDER-LED LEARNING PRODUCT · IN DEVELOPMENT',
    title: 'Lexi-OS', period: 'IN DEVELOPMENT',
    role: 'Founder · Product design and application development',
    summary: 'A learning platform exploring curriculum navigation, adaptive practice and a focused student workspace.',
    context: 'Lexi-OS explores a structured learning experience that organises curriculum content and learning activities in one place.',
    challenge: 'Students need a clearer path from board and grade selection to subjects, chapters, topics and practice without losing context between learning activities.',
    work: ['Developed the public learning experience at the supplied Lexi-OS deployment.','Defined the product direction around board-aware curriculum navigation and structured topic access.','Explored adaptive quizzes and school-level insight as part of the wider product roadmap.','Kept the product status clearly labelled as in development.'],
    stack: ['Next.js','Supabase','Curriculum navigation','Adaptive quiz concepts','Learning analytics concepts'],
    note: 'The supplied public URL is the project link. The product is in development; confirm which features are currently usable before describing them as shipped functionality.',
    image: 'https://image.thum.io/get/width/1400/crop/850/noanimate/https://lexi-os.vercel.app/',
    live: 'https://lexi-os.vercel.app/', repo: '',
  },
];

export default function CaseStudiesPage() {
  return <main className="case-page">
    <header className="case-page-header"><a href="/" className="case-back">← BACK TO PORTFOLIO</a><span>SELECTED WORK / 2026</span></header>
    <section className="case-page-hero">
      <span className="case-page-eyebrow">MAYANK THAKUR · TECHNICAL FOUNDER</span>
      <h1>Building products<br/>and <em>business systems.</em></h1>
      <p>Explore the context, contribution, approach, available evidence and honest project boundaries behind each engagement.</p>
      <div className="case-page-meta"><span>01 — CLIENT OPERATIONS</span><span>02 — BUSINESS SOFTWARE</span><span>03 — LEARNING TECHNOLOGY</span></div>
    </section>
    {cases.map((item) => <section className="case-detail" id={item.id} key={item.id}>
      <div className="case-detail-top"><span>{item.number} / {item.label}</span><span>{item.period}</span></div>
      <div className="case-detail-grid">
        <div className="case-detail-intro"><h2>{item.title}</h2><p className="case-detail-summary">{item.summary}</p><div className="case-detail-role"><small>ROLE</small><b>{item.role}</b></div><div className="case-detail-links">{item.live && <a href={'/case-studies/' + (item.id === 'babydocshop' ? 'babydoc-group' : item.id === 'kritvia' ? 'kritvia-global-dashboard' : 'lexi-os')}>READ CASE STUDY ↗</a>{item.live && <a href={item.live} target="_blank" rel="noreferrer">OPEN PROJECT ↗</a>}}{item.repo && <a href={item.repo} target="_blank" rel="noreferrer">SOURCE REPOSITORY ↗</a>}</div></div>
        <div className="case-detail-media">{item.image ? <img src={item.image} alt={item.title + ' preview'} loading="lazy" decoding="async"/> : <div className="lexi-case-map"><div className="lexi-case-sidebar"><b>KRITVIA</b><span>CEO</span><span>OPERATIONS</span><span>SALES</span><span>FINANCE</span><span>ADMIN</span></div><div className="lexi-case-screen"><div className="lexi-case-top"><i/><i/><i/></div><h3>Business command centre</h3><p>CRM · Operations · Finance</p><div className="lexi-case-windows"><b>ROLE-BASED WORKSPACES</b><b>RISK ALERTS</b><b>DECISION VISIBILITY</b></div></div></div>}<small>{item.note}</small></div>
      </div>
      <div className="case-detail-columns"><article><span>THE CONTEXT</span><p>{item.context}</p></article><article><span>THE CHALLENGE</span><p>{item.challenge}</p></article></div>
      <div className="case-detail-work"><div><span>MY CONTRIBUTION</span><h3>From requirements<br/>to a clear direction.</h3></div><ul>{item.work.map((point) => <li key={point}>{point}</li>)}</ul></div>
      <div className="case-detail-stack"><span>CAPABILITIES & TOOLS</span><div className="case-tech-tags">{item.stack.map((tag) => <b key={tag}>{tag}</b>)}</div></div>
    </section>)}
    <section className="case-page-cta"><span>HIRING OR BUILDING?</span><h2>Let’s find the<br/><em>right next step.</em></h2><a href="/careers">CAREER OPPORTUNITIES ↗</a><a href="/work-with-me">WORK WITH ME ↗</a></section>
    <footer className="case-page-footer"><a href="/">M. T. / MAYANK THAKUR</a><span>NEW DELHI · INDIA · REMOTE WORLDWIDE</span><a href="/Mayank_Thakur_Technical_Lead_CV.pdf" download>DOWNLOAD CV ↓</a></footer>
  </main>;
}
