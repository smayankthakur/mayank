const projects = [
  { name: 'The BabyDoc Group', type: 'E-commerce operations · Ireland', text: 'Supported operations processing approximately €80,000 in monthly order value. Worked on inventory visibility, dead-stock reduction initiatives, abandoned-cart recovery and email marketing.' },
  { name: 'HairDoc', type: 'Digital growth', text: 'Contributed to digital initiatives associated with an approximately 50% increase in patient enquiries.' },
  { name: 'PreVot Associates', type: 'Lead generation', text: 'Contributed to digital initiatives associated with an approximately 40% increase in monthly lead enquiries.' },
  { name: 'Global Corporate Tour', type: 'Workflow improvement', text: 'Contributed to workflow improvements associated with an approximately 30% reduction in tour-management time.' }
];
const capabilities = [
  ['Web engineering', 'React, Next.js, JavaScript, TypeScript, Node.js, PHP'],
  ['Commerce & CMS', 'WordPress, Shopify, e-commerce operations'],
  ['Data & tooling', 'Supabase, SQL, Git'],
  ['AI automation', 'OpenAI API, Claude API, Zapier, WhatsApp Business API'],
  ['Technical leadership', 'Production coding, team leadership, delivery ownership, SOPs']
];
export default function Home() {
  return <main>
    <nav><a className="brand" href="#">MT<span>.</span></a><div><a href="#work">Work</a><a href="#skills">Expertise</a><a href="#about">About</a><a className="navcta" href="mailto:smayankthakur25@gmail.com">Contact</a></div></nav>
    <section className="hero">
      <p className="eyebrow">SOFTWARE ENGINEER · FOUNDER · TECHNICAL LEAD</p>
      <h1>Building useful digital products.<br/><em>Leading teams that deliver.</em></h1>
      <p className="intro">I’m Mayank Thakur, a hands-on software engineer and founder with 9+ years of experience across web development, e-commerce, digital operations and AI-powered automation.</p>
      <div className="actions"><a className="primary" href="mailto:smayankthakur25@gmail.com">Let’s talk <span>↗</span></a><a className="secondary" href="https://www.linkedin.com/in/mayank-thakur-438101138/" target="_blank">LinkedIn ↗</a><a className="secondary" href="https://github.com/Smayankthakur" target="_blank">GitHub ↗</a></div>
      <div className="stats"><div><strong>9+</strong><span>Years in digital delivery</span></div><div><strong>8</strong><span>Developers & designers led</span></div><div><strong>100+</strong><span>Projects delivered*</span></div></div>
      <small>*Project total based on founder-provided career information; update with a verifiable portfolio list before publication.</small>
    </section>
    <section id="about" className="section split"><div><p className="eyebrow">01 / PROFILE</p><h2>Engineer at heart.<br/>Founder by experience.</h2></div><div><p>I founded Sitelytc Digital Media in 2018 and became Director / Operations Lead in September 2021. I continue to write production code while leading and coordinating a cross-functional team of up to eight developers and designers.</p><p>Alongside building the business, I have delivered freelance client engagements for organisations in India and Ireland. My work combines hands-on implementation with ownership of scope, quality, communication and delivery.</p><p className="note">Open to Senior Engineer and Technical Lead opportunities in Germany. English: professional working proficiency · Hindi: native · German: learning not yet started.</p></div></section>
    <section id="work" className="section"><p className="eyebrow">02 / SELECTED WORK</p><h2>Business outcomes, supported by technology.</h2><div className="cards">{projects.map((p,i)=><article className="project" key={p.name}><span>0{i+1} / {p.type}</span><h3>{p.name}</h3><p>{p.text}</p></article>)}</div></section>
    <section id="skills" className="section"><p className="eyebrow">03 / CAPABILITIES</p><h2>What I work with.</h2><div className="skills">{capabilities.map(([a,b])=><div className="skill" key={a}><h3>{a}</h3><p>{b}</p></div>)}</div></section>
    <section className="section"><p className="eyebrow">04 / EXPERIENCE</p><h2>A founder-led career across engineering and operations.</h2><div className="timeline">
      <div><b>2018 — Present</b><h3>Sitelytc Digital Media</h3><p>Founder (2018); Director / Operations Lead (September 2021–Present). Parallel founder-led business alongside client engagements.</p></div>
      <div><b>2024 — 2025</b><h3>The BabyDoc Group · Ireland</h3><p>Freelance Digital Operations Consultant via Sitelytc.</p></div>
      <div><b>2023 — 2024</b><h3>CuringBusy</h3><p>Freelance Web Developer / Delivery Executive via Sitelytc.</p></div>
      <div><b>2021 — 2023</b><h3>Trendzup Media</h3><p>Freelance Web Developer via Sitelytc; WordPress, Amazon Seller Central and Shopify coordination.</p></div>
      <div><b>2020 — 2021</b><h3>SISDY Estylo Solutions LLP</h3><p>Executive Assistant to CEO.</p></div>
      <div><b>2017 — 2019</b><h3>Daftaar Workspaces Pvt. Ltd.</h3><p>Community Relations Manager.</p></div>
    </div></section>
    <footer><p className="eyebrow">HAVE A PROJECT OR ROLE IN MIND?</p><h2>Let’s build something that works.</h2><a className="primary" href="mailto:smayankthakur25@gmail.com">smayankthakur25@gmail.com ↗</a><div className="footlinks"><a href="https://www.linkedin.com/in/mayank-thakur-438101138/">LinkedIn</a><a href="https://github.com/Smayankthakur">GitHub</a><a href="https://mayank.sitelytc.com/">Current portfolio</a></div><small>© {new Date().getFullYear()} Mayank Thakur</small></footer>
  </main>;
}
