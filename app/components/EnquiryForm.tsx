'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';

type EnquiryKind = 'career' | 'client';

export function EnquiryForm({ kind }: { kind: EnquiryKind }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('sending');
    setError('');
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, kind }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Unable to send your message.');
      setStatus('success');
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send your message. Please try again.');
      setStatus('error');
    }
  }

  const career = kind === 'career';

  return (
    <form className="lead-form" onSubmit={handleSubmit} aria-label={career ? 'Hiring enquiry form' : 'Project enquiry form'}>
      <div className="lead-form-grid">
        <label>Your name<input name="name" required minLength={2} maxLength={100} autoComplete="name" placeholder="Full name" /></label>
        <label>Email address<input name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@company.com" /></label>
        <label>Company<input name="company" maxLength={120} autoComplete="organization" placeholder="Company name (optional)" /></label>
        {career
          ? <label>Role / opportunity<input name="role" maxLength={120} placeholder="e.g. Full-Stack Developer" /></label>
          : <label>Project type<select name="projectType" defaultValue=""><option value="">Choose a project type</option><option>Business website</option><option>E-commerce</option><option>Web application</option><option>SaaS / product development</option><option>Technical delivery partnership</option><option>Other</option></select></label>}
        {!career && <label>Indicative budget<select name="budget" defaultValue=""><option value="">Prefer to discuss</option><option>Under ₹50,000</option><option>₹50,000–₹1 lakh</option><option>₹1–3 lakh</option><option>₹3–5 lakh</option><option>₹5 lakh+</option></select></label>}
        {!career && <label>Expected timeline<select name="timeline" defaultValue=""><option value="">Not decided</option><option>Within 2 weeks</option><option>Within 1 month</option><option>1–3 months</option><option>Flexible</option></select></label>}
      </div>
      <label>Phone (optional)<input name="phone" type="tel" maxLength={30} autoComplete="tel" placeholder="+91 ..." /></label>
      <label>{career ? 'Tell me about the opportunity' : 'Tell me about your project'}<textarea name="message" required minLength={10} maxLength={5000} rows={5} placeholder={career ? 'Role, responsibilities, location and next steps...' : 'What are you looking to build, improve or solve?'} /></label>
      <label className="lead-honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <label className="lead-consent"><input type="checkbox" name="consent" required /> I agree that my details may be used to respond to this enquiry. See the <a href="/privacy" target="_blank" rel="noreferrer">Privacy Policy</a>.</label>
      <div className="lead-form-actions">
        <button className="button primary" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : career ? 'Send hiring enquiry ↗' : 'Send project enquiry ↗'}</button>
        <span role="status" aria-live="polite">{status === 'success' ? 'Thanks — your enquiry has been sent.' : status === 'error' ? error : 'Your details are only used to respond to this enquiry.'}</span>
      </div>
    </form>
  );
}
