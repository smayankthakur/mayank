'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const measurementId = process.env.NEXT_PUBLIC_GA_ID;

export function AnalyticsConsent() {
  const [consent, setConsent] = useState<'granted' | 'denied' | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem('portfolio-analytics-consent');
    if (saved === 'granted' || saved === 'denied') setConsent(saved);
  }, []);

  useEffect(() => {
    if (!measurementId || consent !== 'granted') return;
    const trackClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest<HTMLAnchorElement | HTMLButtonElement>('[data-track]');
      if (!link || !window.gtag) return;
      window.gtag('event', 'portfolio_interaction', {
        event_category: 'engagement',
        event_label: link.dataset.track || 'unknown',
      });
    };
    document.addEventListener('click', trackClick, true);
    return () => document.removeEventListener('click', trackClick, true);
  }, [consent]);

  if (!measurementId) return null;

  const choose = (value: 'granted' | 'denied') => {
    window.localStorage.setItem('portfolio-analytics-consent', value);
    setConsent(value);
  };

  return <>
    {consent === 'granted' && <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive"/>
      <Script id="portfolio-ga-init" strategy="afterInteractive" dangerouslySetInnerHTML={{__html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${measurementId}',{anonymize_ip:true});`}}/>
    </>}
    {consent === null && <aside className="analytics-consent" role="dialog" aria-label="Analytics preferences">
      <div><b>Help improve this portfolio</b><p>Optional, privacy-conscious analytics help me understand which sections are useful. Analytics stay off unless you accept.</p></div>
      <div className="analytics-consent-actions"><button type="button" onClick={()=>choose('denied')}>Reject</button><button type="button" onClick={()=>choose('granted')}>Accept analytics</button></div>
    </aside>}
  </>;
}
