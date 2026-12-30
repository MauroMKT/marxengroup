import React from 'react';
import { useLocation } from 'react-router-dom';
import { api } from './api';
import { onConsent } from './consent';

let enabled = false;
const sid = () => {
  let v = sessionStorage.getItem('mx_sid');
  if (!v) {
    v = Math.random().toString(36).slice(2) + Date.now().toString(36);
    sessionStorage.setItem('mx_sid', v);
  }
  return v;
};

const SKIP = ['/admin', '/sign-', '/booking/manage'];

function track(path) {
  if (!enabled || SKIP.some((p) => path.startsWith(p))) return;
  const ref = document.referrer && !document.referrer.startsWith(window.location.origin) ? new URL(document.referrer).hostname : null;
  api.post('/analytics/pageview', { path, ref, locale: document.documentElement.lang, sid: sid(), w: window.innerWidth }).catch(() => {});
  if (window.gtag) window.gtag('event', 'page_view', { page_path: path });
}

function loadGA(id) {
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', id, { anonymize_ip: true, send_page_view: false });
}

export function AnalyticsTracker() {
  const { pathname } = useLocation();
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    const onChange = (e) => {
      enabled = !!e.detail?.analytics;
      if (window.gtag) window.gtag('consent', 'update', { analytics_storage: enabled ? 'granted' : 'denied' });
    };
    window.addEventListener('marxen:consent', onChange);
    onConsent('analytics', async () => {
      enabled = true;
      try {
        const { data } = await api.get('/config/public');
        if (data.ga_measurement_id) loadGA(data.ga_measurement_id);
      } catch {}
      setReady(true);
    });
    return () => window.removeEventListener('marxen:consent', onChange);
  }, []);

  React.useEffect(() => {
    if (ready) track(pathname);
  }, [pathname, ready]);
  return null;
}
