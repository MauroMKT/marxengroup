import React from 'react';
import { Link } from 'react-router-dom';
import { Cookie, X } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { localized } from '../data/services';
import { CONSENT_TEXT } from '../data/extras';
import { getConsent, saveConsent } from '../lib/consent';

const Toggle = ({ on, onChange, disabled, testid }) => (
  <button
    type="button"
    role="switch"
    aria-checked={on}
    disabled={disabled}
    onClick={() => onChange(!on)}
    data-testid={testid}
    className={`relative w-11 h-6 flex-shrink-0 border transition-colors duration-200 ${on ? 'bg-white border-white' : 'bg-white/5 border-white/25'} disabled:opacity-60`}
  >
    <span className={`absolute top-0.5 w-4 h-4 transition-[inset-inline-start,background-color] duration-200 ${on ? 'start-[1.4rem] bg-navy-800' : 'start-0.5 bg-chrome-200'}`} />
  </button>
);

export const CookieConsent = () => {
  const { locale } = useI18n();
  const L = (f) => localized(f, locale);
  const [open, setOpen] = React.useState(() => !getConsent());
  const [custom, setCustom] = React.useState(false);
  const [prefs, setPrefs] = React.useState(() => ({ analytics: !!getConsent()?.analytics, marketing: !!getConsent()?.marketing }));

  React.useEffect(() => {
    const reopen = () => {
      const c = getConsent();
      setPrefs({ analytics: !!c?.analytics, marketing: !!c?.marketing });
      setCustom(true);
      setOpen(true);
    };
    window.addEventListener('marxen:consent-open', reopen);
    return () => window.removeEventListener('marxen:consent-open', reopen);
  }, []);

  if (!open) return null;
  const done = (p) => {
    saveConsent(p);
    setOpen(false);
    setCustom(false);
  };

  const rows = [
    { k: 'necessary', on: true, disabled: true },
    { k: 'analytics', on: prefs.analytics },
    { k: 'marketing', on: prefs.marketing },
  ];

  return (
    <div className="fixed inset-x-3 bottom-3 sm:inset-x-auto sm:end-6 sm:bottom-6 z-[60] sm:w-[26rem] animate-fade-up" role="dialog" aria-live="polite" data-testid="cookie-banner">
      <div className="bg-navy-950/95 backdrop-blur-xl border border-white/15 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <Cookie className="w-5 h-5 text-chrome-200 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
          <div className="flex-1">
            <p className="font-display text-lg text-white">{L(CONSENT_TEXT.title)}</p>
            <p className="mt-2 text-sm text-chrome-300 leading-relaxed">
              {L(CONSENT_TEXT.body)}{' '}
              <Link to="/cookies" className="underline underline-offset-4 text-chrome-100 hover:text-white" data-testid="cookie-policy-link">{L(CONSENT_TEXT.policy)}</Link>
            </p>
          </div>
          {custom && getConsent() && (
            <button type="button" onClick={() => setOpen(false)} className="text-chrome-300 hover:text-white" aria-label="close" data-testid="cookie-close">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {custom && (
          <div className="mt-5 space-y-3" data-testid="cookie-prefs">
            {rows.map((r) => (
              <div key={r.k} className="flex items-start justify-between gap-4 border-t border-white/10 pt-3">
                <div>
                  <p className="text-sm text-white font-semibold">{L(CONSENT_TEXT[r.k])}</p>
                  <p className="text-xs text-chrome-300 mt-1">{L(CONSENT_TEXT[`${r.k}_desc`])}</p>
                </div>
                <Toggle on={r.on} disabled={r.disabled} testid={`cookie-toggle-${r.k}`} onChange={(v) => setPrefs((p) => ({ ...p, [r.k]: v }))} />
              </div>
            ))}
          </div>
        )}

        <div className="mt-5 grid grid-cols-2 gap-2">
          {custom ? (
            <button type="button" onClick={() => done(prefs)} className="btn-secondary col-span-2 text-xs" data-testid="cookie-save">{L(CONSENT_TEXT.save)}</button>
          ) : (
            <button type="button" onClick={() => setCustom(true)} className="btn-secondary col-span-2 text-xs" data-testid="cookie-customize">{L(CONSENT_TEXT.customize)}</button>
          )}
          <button type="button" onClick={() => done({ analytics: false, marketing: false })} className="btn-secondary text-xs" data-testid="cookie-reject">{L(CONSENT_TEXT.reject)}</button>
          <button type="button" onClick={() => done({ analytics: true, marketing: true })} className="btn-primary text-xs" data-testid="cookie-accept">{L(CONSENT_TEXT.accept)}</button>
        </div>
      </div>
    </div>
  );
};
