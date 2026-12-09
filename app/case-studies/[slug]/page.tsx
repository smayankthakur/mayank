import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

type CaseStudy = {
  slug: string; number: string; category: string; title: string; subtitle: string;
  period: string; role: string; status: string; summary: string; context: string;
  challenge: string; contribution: string[]; approach: string[]; capabilities: string[];
  evidence: string; limitation: string; next: string; projectUrl?: string; repoUrl?: string;
  visual: 'operations' | 'dashboard' | 'learning';
};

const studies: CaseStudy[] = [
  {
    slug: 'babydoc-group', number: '01', category: 'INTERNATIONAL CLIENT ENGAGEMENT · IRELAND',
    title: 'BabyDoc Group', subtitle: 'Digital operations consulting for an international e-commerce business.',
    period: 'FEB 2024 — OCT 2025', role: 'Freelance Digital Operations Consultant · via Sitelytc',
    status: 'COMPLETED ENGAGEMENT', summary: 'Supporting the people and processes behind a growing online retail operation.',
    context: 'This engagement brought me into an international e-commerce environment where day-to-day execution depended on clear communication, operational coordination and follow-through across teams.',
    challenge: 'The work called for dependable operational support across a distributed business context. Priorities had to be understood, communicated and followed through without overstating the scope of an external consulting role.',
    contribution: [
      'Provided freelance digital operations consulting during the engagement.',
      'Supported coordination and follow-through across digital business operations.',
      'Worked with the business team on operational priorities and delivery communication.',
      'Helped maintain clarity around ongoing work and cross-functional handoffs.'
    ],
    approach: [
      'Understand the operational context and the people involved before proposing changes.',
      'Keep communication and follow-up practical, clear and action-oriented.',
      'Represent the contribution accurately as consulting and operations support, not storefront ownership or development.'
    ],
    capabilities: ['Digital operations consulting', 'E-commerce operations context', 'Cross-functional coordination', 'Delivery communication'],
    evidence: 'Engagement period: February 2024 to October 2025. Role: freelance Digital Operations Consultant.',
    limitation: 'This case study describes my consulting engagement. It does not claim that I designed, developed or owned the BabyDoc storefront, nor does it publish confidential business metrics.',
    next: 'The experience strengthened my ability to work across business and technical teams, understand operational constraints and keep delivery conversations grounded.',
    projectUrl: 'https://babydoc-web.vercel.app/', visual: 'operations'
  },
  {
    slug: 'kritvia-global-dashboard', number: '02', category: 'FOUNDER-LED BUSINESS SOFTWARE · PRODUCT',
    title: 'Kritvia Global Dashboard', subtitle: 'A product direction for a connected, role-aware business workspace.',
    period: 'PRODUCT DEVELOPMENT', role: 'Founder · Product direction and application development',
    status: 'PRODUCT CONCEPT / IN DEVELOPMENT', summary: 'Exploring how teams can bring business functions and execution visibility into one workspace.',
    context: 'Kritvia is a founder-led SaaS direction focused on making business work easier to see and coordinate. The concept connects operational areas such as CRM, projects, finance and team workflows under a shared workspace model.',
    challenge: 'A business owner, manager, virtual assistant and client do not need the same information or permissions. The product direction therefore explores role-appropriate workspaces while preserving a shared view of work and priorities.',
    contribution: [
      'Defined the product direction around connected CRM, operations and finance workflows.',
      'Defined role-based workspace concepts for CEO, Manager, VA and Client roles.',
      'Explored a light and dark theme direction for the product experience.',
      'Outlined risk alerts and decision visibility as product goals.'
    ],
    approach: [
      'Start with user roles and the decisions each role needs to make.',
      'Group business activity into understandable modules rather than a single overloaded dashboard.',
      'Treat access, visibility and operational clarity as product design concerns from the beginning.'
    ],
    capabilities: ['Product discovery', 'Role-based workspace modelling', 'Business workflow design', 'Dashboard UX direction', 'SaaS product thinking'],
    evidence: 'Product direction and a private source repository are available for review where access is authorised.',
    limitation: 'The repository is private. This page describes product direction and planned capabilities; it does not claim that every listed module is implemented, deployed or production-ready.',
    next: 'The next useful milestone is to validate the core role-based workflows with real users, then publish a demonstrable feature set and technical architecture.',
    repoUrl: 'https://github.com/smayankthakur/Kritvia-Global-Dashboard', visual: 'dashboard'
  },
  {
    slug: 'lexi-os', number: '03', category: 'FOUNDER-LED LEARNING PRODUCT · IN DEVELOPMENT',
    title: 'Lexi-OS', subtitle: 'A structured learning experience exploring curriculum navigation and practice.',
    period: 'IN DEVELOPMENT', role: 'Founder · Product design and application development',
    status: 'PUBLIC DEVELOPMENT DEPLOYMENT', summary: 'A learning platform concept that organises curriculum content into a clearer student journey.',
    context: 'Lexi-OS explores a structured learning experience for students, starting with board and grade context and moving through subjects, chapters, topics and practice.',
    challenge: 'Learning content can feel fragmented when students have to move between disconnected topics and activities. The product direction aims to make the learning path easier to understand and navigate.',
    contribution: [
      'Developed the public learning experience at the supplied Lexi-OS deployment.',
      'Defined the product direction around board-aware curriculum navigation and structured topic access.',
      'Explored adaptive quizzes and school-level insight as part of the wider product roadmap.',
      'Kept the product status clearly labelled as in development.'
    ],
    approach: [
      'Organise learning around the student’s board, grade and subject context.',
      'Make the path from subject to chapter and topic explicit.',
      'Treat adaptive practice and school-level insight as roadmap areas until their shipped scope is verified.'
    ],
    capabilities: ['Next.js', 'Supabase', 'Curriculum navigation', 'Learning product UX', 'Adaptive quiz concepts'],
    evidence: 'A public development deployment is available to inspect.',
    limitation: 'Lexi-OS is in development. The case study does not claim commercial launch, school adoption or that every roadmap feature is currently available.',
    next: 'The next milestone is to verify the end-to-end student journey, document the implemented quiz behaviour and gather feedback from learners and educators.',
    projectUrl: 'https://lexi-os.vercel.app/', visual: 'learning'
  }
];

export function generateStaticParams() {
  return studies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const item = studies.find((study) => study.slug === params.slug);
  if (!item) return { title: 'Case study not found' };
  return {
    title: item.title + ' — Case Study',
    description: item.subtitle,
    alternates: { canonical: '/case-studies/' + item.slug },
    openGraph: { title: item.title + ' — Mayank Thakur', description: item.subtitle, type: 'article' }
  };
}

function ProjectVisual({ type, title }: { type: CaseStudy['visual']; title: string }) {
  if (type === 'operations') return (
    <div className="study-visual study-visual-operations" role="img" aria-label="Editorial illustration representing digital operations consulting">
      <span className="study-visual-label">ENGAGEMENT CONTEXT</span>
      <div className="ops-visual-mark">B<span>.</span></div>
      <strong>People · Process · Follow-through</strong>
      <small>INTERNATIONAL E-COMMERCE OPERATIONS</small>
    </div>
  );
  if (type === 'dashboard') return (
    <div className="study-visual study-visual-dashboard" role="img" aria-label="Illustrative product direction visual for Kritvia">
      <span className="study-visual-label">ILLUSTRATIVE PRODUCT DIRECTION · NOT A PRODUCT SCREENSHOT</span>
      <div className="study-dashboard">
        <aside><b>KRITVIA</b><i>OVERVIEW</i><i>OPERATIONS</i><i>CRM</i><i>FINANCE</i><i>PROJECTS</i></aside>
        <div className="study-dashboard-main"><small>BUSINESS WORKSPACE</small><h3>One view.<br/>Clearer execution.</h3><div><b>CEO</b><b>MANAGER</b><b>VA</b><b>CLIENT</b></div><p>Role-aware views · Shared priorities · Connected workflows</p></div>
      </div>
    </div>
  );
  return (
    <div className="study-visual study-visual-learning" role="img" aria-label="Illustrative learning journey visual for Lexi-OS">
      <span className="study-visual-label">ILLUSTRATIVE LEARNING JOURNEY · NOT A PRODUCT SCREENSHOT</span>
      <div className="study-learning-path"><b>LEARNING PATH</b><div><i>01</i><strong>Board & Grade</strong></div><div><i>02</i><strong>Subject</strong></div><div><i>03</i><strong>Chapter & Topic</strong></div><div><i>04</i><strong>Practice</strong></div></div>
    </div>
  );
}

export default function CaseStudyDetail({ params }: { params: { slug: string } }) {
  const item = studies.find((study) => study.slug === params.slug);
  if (!item) notFound();
  return (
    <main className="case-page study-detail-page">
      <header className="case-page-header"><a href="/case-studies" className="case-back">← ALL CASE STUDIES</a><span>SELECTED WORK / {item.number}</span></header>
      <section className="case-page-hero study-detail-hero">
        <span className="case-page-eyebrow">MAYANK THAKUR · TECHNICAL FOUNDER · INDIA</span>
        <p className="study-category">{item.category}</p>
        <h1>{item.title}<br/><em>{item.subtitle}</em></h1>
        <p>{item.summary}</p>
        <div className="study-meta"><span><small>ROLE</small>{item.role}</span><span><small>PERIOD</small>{item.period}</span><span><small>STATUS</small>{item.status}</span></div>
      </section>
      <section className="study-visual-wrap"><ProjectVisual type={item.visual} title={item.title}/></section>
      <section className="case-detail study-detail-section">
        <div className="case-detail-columns">
          <article><span>01 / CONTEXT</span><p>{item.context}</p></article>
          <article><span>02 / CHALLENGE</span><p>{item.challenge}</p></article>
        </div>
        <div className="case-detail-work"><div><span>03 / MY CONTRIBUTION</span><h3>What I brought<br/>to the work.</h3></div><ul>{item.contribution.map((point) => <li key={point}>{point}</li>)}</ul></div>
        <div className="case-detail-architecture"><div><span>04 / APPROACH</span><h3>How I<br/>thought about it.</h3></div><div className="architecture-flow">{item.approach.map((point, index) => <div className="architecture-step" key={point}><span>0{index + 1}</span><div><b>{['Understand the context','Design for clarity','Keep claims grounded'][index] || 'Move deliberately'}</b><p>{point}</p></div></div>)}</div></div>
        <div className="case-detail-bottom"><div><span>CAPABILITIES & TOOLS</span><div className="case-tech-tags">{item.capabilities.map((tag) => <b key={tag}>{tag}</b>)}</div></div><div className="case-outcome"><span>AVAILABLE EVIDENCE</span><p>{item.evidence}</p><span>PROJECT SCOPE NOTE</span><p>{item.limitation}</p><span>WHAT COMES NEXT</span><p>{item.next}</p></div></div>
        <div className="case-detail-links study-links">{item.projectUrl && <a href={item.projectUrl} target="_blank" rel="noreferrer">OPEN PUBLIC PROJECT ↗</a>}{item.repoUrl && <a href={item.repoUrl} target="_blank" rel="noreferrer">SOURCE REPOSITORY ↗</a>}</div>
      </section>
      <section className="case-page-cta"><span>HIRING OR BUILDING?</span><h2>Let’s find the<br/><em>right next step.</em></h2><a href="/careers">CAREER OPPORTUNITIES ↗</a><a href="/work-with-me">WORK WITH ME ↗</a></section>
      <footer className="case-page-footer"><a href="/">M. T. / MAYANK THAKUR</a><span>NEW DELHI · INDIA</span><a href="/Mayank_Thakur_Technical_Lead_CV.pdf" download>DOWNLOAD CV ↓</a></footer>
    </main>
  );
}
