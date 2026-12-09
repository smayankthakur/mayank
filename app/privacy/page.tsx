import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How information submitted through Mayank Thakur’s portfolio enquiry forms is handled.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <main className="case-page">
      <header className="case-page-header"><a href="/" className="case-back">← PORTFOLIO</a><span>PRIVACY</span></header>
      <section className="case-page-hero">
        <span className="case-page-eyebrow">MAYANK THAKUR · NEW DELHI, INDIA</span>
        <h1>Your information.<br /><em>Handled with care.</em></h1>
        <p>This page explains how information submitted through the portfolio contact forms is used.</p>
      </section>
      <section className="case-detail">
        <h2>Information collected</h2>
        <p className="case-detail-summary">If you submit an enquiry, the form may collect your name, email address, phone number, company, role or project details, budget range, timeline and message.</p>
        <h2>How it is used</h2>
        <p className="case-detail-summary">The information is used only to review and respond to your enquiry, discuss a potential role or project, and maintain relevant communication.</p>
        <h2>Sharing and storage</h2>
        <p className="case-detail-summary">Enquiry information is sent through the website’s configured email provider to the portfolio owner. It is not intentionally sold or used for advertising. Email providers and hosting infrastructure may process information as part of delivering the service.</p>
        <h2>Retention and requests</h2>
        <p className="case-detail-summary">Information is retained only as reasonably needed to respond and manage the resulting conversation. To request access, correction or deletion of an enquiry, email <a href="mailto:smayankthakur25@gmail.com">smayankthakur25@gmail.com</a>.</p>
        <p className="case-detail-summary">Do not submit passwords, payment-card details, government identification numbers or other sensitive information through these forms.</p>
        <small>Last updated: 9 December 2026</small>
      </section>
      <footer className="case-page-footer"><a href="/">M. T. / MAYANK THAKUR</a><span>NEW DELHI · INDIA</span><a href="mailto:smayankthakur25@gmail.com">CONTACT</a></footer>
    </main>
  );
}
