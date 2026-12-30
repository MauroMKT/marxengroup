import React from 'react';
import { useI18n } from '../i18n/I18nContext';
import { useSearchParams } from 'react-router-dom';
import { MACRO_CATEGORIES, localized } from '../data/services';
import { createLead } from '../lib/api';
import Reveal from '../components/Reveal';
import { PageHero } from '../components/PageHero';
import { PAGE_TEXT } from '../data/home';
import { BOOKING_TEXT } from '../data/extras';
import SEOHead from '../components/SEOHead';
import { contactPageSchema } from '../lib/jsonld';
import { Send, CheckCircle2, AlertTriangle, Mail, MapPin, Phone } from 'lucide-react';

export default function ContactPage() {
  const { t, locale } = useI18n();
  const [params] = useSearchParams();

  const initialInterest = params.get('interest') || '';

  const [form, setForm] = React.useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    interest: initialInterest,
    message: '',
  });
  const [status, setStatus] = React.useState('idle'); // idle | sending | success | error
  const [error, setError] = React.useState(null);

  // Anti-spam guards (zero UX cost for humans):
  //   - mountedAt: timestamp set when the page mounts; the backend rejects
  //     submissions faster than 3 seconds (bots fill forms instantly).
  //   - honeypot: a CSS-hidden field humans never see; bots fill every input.
  const mountedAt = React.useRef(Date.now());
  const [honeypot, setHoneypot] = React.useState('');

  function update(k) {
    return (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    setError(null);
    try {
      await createLead({
        name: form.name,
        email: form.email,
        company: form.company || null,
        phone: form.phone || null,
        interest: form.interest || null,
        message: form.message,
        locale,
        // Anti-spam payload — silently consumed by the backend.
        website: honeypot,
        elapsed_ms: Date.now() - mountedAt.current,
      });
      setStatus('success');
      setForm({ name: '', email: '', company: '', phone: '', interest: '', message: '' });
    } catch (err) {
      setStatus('error');
      setError(err?.response?.data?.detail?.[0]?.msg || err?.message || 'error');
    }
  }

  return (
    <main className="pb-24" data-testid="contact-page">
      <SEOHead
        title={`${t.contact.title_a} ${t.contact.title_b}${t.meta.suffix}`}
        description={t.contact.subtitle}
        jsonLd={contactPageSchema({
          locale,
          name: `${t.contact.title_a} ${t.contact.title_b}`,
          description: t.contact.subtitle,
        })}
      />
      <PageHero
        image="https://images.unsplash.com/photo-1797087068433-3f701a70f9c9?crop=entropy&cs=srgb&fm=jpg&q=80&w=1920"
        eyebrow={t.contact.eyebrow}
        title={t.contact.title_a}
        accent={t.contact.title_b}
        subtitle={t.contact.subtitle}
        actions={[{ href: '#contact-form', label: localized(PAGE_TEXT.write_us, locale) }, { to: '/services#book-call', label: localized(BOOKING_TEXT.cta, locale) }]}
        tall={false}
        testid="contact-hero"
      />

      <section id="contact-form" className="container-prose mt-20 grid lg:grid-cols-12 gap-12 lg:gap-20 scroll-mt-28">
        <Reveal className="lg:col-span-7">
          {status === 'success' ? (
            <div
              className="bg-navy-800 border border-white/15 p-10 md:p-14"
              data-testid="contact-success"
            >
              <CheckCircle2 className="w-10 h-10 text-chrome-200" strokeWidth={1.4} />
              <h2 className="font-display text-3xl md:text-4xl text-white mt-6">
                {t.contact.success_title}
              </h2>
              <p className="mt-4 text-chrome-100 text-lg leading-relaxed">
                {t.contact.success_body}
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-8 btn-secondary"
                data-testid="contact-send-another"
              >
                {localized({ it: 'Invia un\'altra richiesta', en: 'Send another message' }, locale)}
              </button>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              className="bg-navy-800 border border-white/10 p-8 md:p-12 space-y-6"
              data-testid="contact-form"
            >
              {/* Honeypot — invisible to humans, irresistible for bots.
                  Real users never fill this; the backend rejects submissions
                  where this is non-empty. Hidden via CSS off-screen positioning
                  (more reliable than display:none, which some bots detect). */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  insetInlineStart: '-10000px',
                  width: '1px',
                  height: '1px',
                  overflow: 'hidden',
                }}
              >
                <label htmlFor="website-url">Website (leave blank)</label>
                <input
                  id="website-url"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-chrome-200 text-xs uppercase tracking-[0.28em] mb-2">
                    {t.contact.name} *
                  </label>
                  <input
                    type="text"
                    required
                    minLength={2}
                    className="input-marxen"
                    value={form.name}
                    onChange={update('name')}
                    data-testid="contact-input-name"
                  />
                </div>
                <div>
                  <label className="block text-chrome-200 text-xs uppercase tracking-[0.28em] mb-2">
                    {t.contact.email} *
                  </label>
                  <input
                    type="email"
                    required
                    className="input-marxen"
                    value={form.email}
                    onChange={update('email')}
                    data-testid="contact-input-email"
                  />
                </div>
                <div>
                  <label className="block text-chrome-200 text-xs uppercase tracking-[0.28em] mb-2">
                    {t.contact.company}
                  </label>
                  <input
                    type="text"
                    className="input-marxen"
                    value={form.company}
                    onChange={update('company')}
                    data-testid="contact-input-company"
                  />
                </div>
                <div>
                  <label className="block text-chrome-200 text-xs uppercase tracking-[0.28em] mb-2">
                    {t.contact.phone}
                  </label>
                  <input
                    type="tel"
                    className="input-marxen"
                    value={form.phone}
                    onChange={update('phone')}
                    data-testid="contact-input-phone"
                  />
                </div>
              </div>

              <div>
                <label className="block text-chrome-200 text-xs uppercase tracking-[0.28em] mb-2">
                  {t.contact.interest}
                </label>
                <select
                  className="input-marxen"
                  value={form.interest}
                  onChange={update('interest')}
                  data-testid="contact-select-interest"
                >
                  <option value="" className="bg-navy-900">
                    {t.contact.interest_choose}
                  </option>
                  {MACRO_CATEGORIES.map((m) => (
                    <option key={m.slug} value={m.slug} className="bg-navy-900">
                      {localized(m.name, locale)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-chrome-200 text-xs uppercase tracking-[0.28em] mb-2">
                  {t.contact.message} *
                </label>
                <textarea
                  required
                  minLength={5}
                  rows={6}
                  className="input-marxen resize-none"
                  placeholder={t.contact.message_placeholder}
                  value={form.message}
                  onChange={update('message')}
                  data-testid="contact-input-message"
                />
              </div>

              {status === 'error' && (
                <div
                  className="flex items-start gap-3 p-4 border border-red-300/40 bg-red-300/5 text-red-100"
                  data-testid="contact-error"
                >
                  <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <p className="text-sm leading-relaxed">
                    {t.contact.error}
                    {error && <span className="block opacity-70 mt-1">{String(error)}</span>}
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                <span className="text-chrome-300 text-xs uppercase tracking-[0.22em]">
                  * {localized({ it: 'Campi obbligatori', en: 'Required fields' }, locale)}
                </span>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  data-testid="contact-submit"
                >
                  {status === 'sending'
                    ? localized({ it: 'Invio in corso...', en: 'Sending...' }, locale)
                    : t.contact.submit}{' '}
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </Reveal>

        <Reveal delay={150} className="lg:col-span-5 space-y-10">
          <div>
            <span className="eyebrow">{t.contact.offices}</span>
            <p className="mt-5 font-display text-2xl md:text-3xl text-white leading-snug">
              {t.contact.offices_text}
            </p>
          </div>

          <div className="space-y-5 text-chrome-100">
            <a
              href="mailto:hello@marxengroup.com"
              className="flex items-center gap-3 hover:text-white"
              data-testid="contact-email-link"
            >
              <Mail className="w-5 h-5 text-chrome-200" />
              hello@marxengroup.com
            </a>
            <a
              href="tel:+390000000000"
              className="flex items-center gap-3 hover:text-white"
              data-testid="contact-phone-link"
            >
              <Phone className="w-5 h-5 text-chrome-200" />
              +39 · +1 · +34 · +49 · +54
            </a>
            <p className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-chrome-200 mt-0.5" />
              <span>
                {localized(
                  {
                    it: 'Operatività distribuita: i nostri team locali parlano la lingua del tuo mercato.',
                    en: 'Distributed operations: our local teams speak the language of your market.',
                  },
                  locale
                )}
              </span>
            </p>
          </div>

          <div className="bg-navy-800 border border-white/10 p-7">
            <p className="text-chrome-200 text-xs uppercase tracking-[0.28em] mb-3">
              {localized({ it: 'Tempo di risposta', en: 'Response time' }, locale)}
            </p>
            <p className="font-display text-3xl text-white">
              {localized(
                { it: 'entro 24h lavorative', en: 'within 24 working hours' },
                locale
              )}
            </p>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
