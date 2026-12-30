import React from 'react';
import { Check, Plus } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import Reveal from '../Reveal';
import { localized } from '../../data/services';
import { RE_TEXT as T } from '../../data/realEstate';
import { createLead } from '../../lib/api';

export const useL = () => {
  const { locale } = useI18n();
  return (f) => localized(f, locale);
};

export const Head = ({ eyebrow, title, center }) => (
  <Reveal className={`mb-12 lg:mb-16 ${center ? 'text-center' : ''}`}>
    <span className="eyebrow">{eyebrow}</span>
    <h2 className={`font-display text-3xl sm:text-4xl lg:text-5xl text-white mt-5 leading-[1.08] tracking-tight max-w-3xl ${center ? 'mx-auto' : ''}`}>{title}</h2>
  </Reveal>
);

export const Problems = () => {
  const L = useL();
  return (
    <section className="container-prose py-24 sm:py-32 grid lg:grid-cols-12 gap-10" data-testid="offer-problems">
      <div className="lg:col-span-5"><Head eyebrow={L(T.problem_eyebrow)} title={L(T.problem_title)} /></div>
      <ul className="lg:col-span-7 border-t border-white/10">
        {T.problems.map((p, i) => (
          <Reveal as="li" key={i} delay={i * 80} className="flex gap-5 py-6 border-b border-white/10">
            <span className="text-chrome-400 text-sm font-semibold tracking-[0.2em] pt-1" dir="ltr">0{i + 1}</span>
            <span className="text-white text-lg leading-snug">{L(p)}</span>
          </Reveal>
        ))}
      </ul>
    </section>
  );
};

export const Pillars = () => {
  const L = useL();
  return (
    <section className="bg-navy-900 border-y border-white/10 py-24 sm:py-32" data-testid="offer-pillars">
      <div className="container-prose">
        <Head eyebrow={L(T.engine_eyebrow)} title={L(T.engine_title)} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {T.pillars.map((p, i) => (
            <Reveal key={i} delay={i * 90} className="h-full">
              <div className="h-full rounded-2xl border border-white/10 bg-navy-950 p-7 transition-colors duration-300 hover:border-chrome-200/50" data-testid={`offer-pillar-${i}`}>
                <span className="text-chrome-400 text-sm font-semibold tracking-[0.2em]" dir="ltr">0{i + 1}</span>
                <h3 className="font-display text-xl sm:text-2xl text-white mt-6 leading-tight">{L(p.t)}</h3>
                <p className="mt-4 text-chrome-100 leading-relaxed text-[0.95rem]">{L(p.b)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Extras = () => {
  const L = useL();
  return (
    <section className="container-prose py-24 sm:py-32" data-testid="offer-extras">
      <Head eyebrow={L(T.extras_eyebrow)} title={L(T.extras_title)} />
      <div className="grid lg:grid-cols-2 gap-5">
        {T.extras.map((x, i) => (
          <Reveal key={i} delay={i * 100} className="h-full">
            <div className="h-full rounded-2xl border border-white/10 bg-navy-900 p-8 sm:p-10 flex flex-col" data-testid={`offer-extra-${i}`}>
              <h3 className="font-display text-2xl sm:text-3xl text-white leading-tight">{L(x.t)}</h3>
              <p className="mt-4 text-chrome-100 leading-relaxed">{L(x.b)}</p>
              <ul className="mt-7 space-y-3 flex-1">
                {x.items.map((it, j) => (
                  <li key={j} className="flex gap-3 text-white text-[0.95rem]"><Check className="w-4 h-4 mt-1 text-chrome-200 flex-shrink-0" />{L(it)}</li>
                ))}
              </ul>
              <a href="#re-brief" className="pill-ghost mt-8 self-start" data-testid={`offer-extra-cta-${i}`}>{L(T.offer_cta)}</a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export const Specs = () => {
  const L = useL();
  return (
    <section className="container-prose py-24 sm:py-32 grid lg:grid-cols-12 gap-10" data-testid="offer-specs">
      <div className="lg:col-span-4"><Head eyebrow={L(T.specs_eyebrow)} title={L(T.specs_title)} /></div>
      <dl className="lg:col-span-8 border-t border-white/10">
        {T.specs.map((s, i) => (
          <Reveal key={i} delay={i * 70} className="grid sm:grid-cols-12 gap-2 sm:gap-6 py-6 border-b border-white/10">
            <dt className="sm:col-span-4 text-[0.7rem] uppercase tracking-[0.22em] text-chrome-300 font-semibold pt-1">{L(s.l)}</dt>
            <dd className="sm:col-span-8 text-white text-lg leading-snug">{L(s.v)}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
};

export const Process = () => {
  const L = useL();
  return (
    <section className="bg-navy-900 border-y border-white/10 py-24 sm:py-32" data-testid="offer-process">
      <div className="container-prose">
        <Head eyebrow={L(T.process_eyebrow)} title={L(T.process_title)} />
        <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {T.steps.map((s, i) => (
            <Reveal as="li" key={i} delay={i * 90} className="border-t border-chrome-200/40 pt-6">
              <span className="text-chrome-300 text-xs font-semibold tracking-[0.25em]" dir="ltr">0{i + 1}</span>
              <h3 className="font-display text-xl sm:text-2xl text-white mt-4">{L(s.t)}</h3>
              <p className="mt-3 text-chrome-100 leading-relaxed text-[0.95rem]">{L(s.b)}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
};

export const Packages = () => {
  const L = useL();
  return (
    <section className="container-prose py-24 sm:py-32" data-testid="offer-packages">
      <Head eyebrow={L(T.packages_eyebrow)} title={L(T.packages_title)} />
      <div className="grid lg:grid-cols-3 gap-5">
        {T.packages.map((p, i) => (
          <Reveal key={i} delay={i * 90} className="h-full">
            <div className={`h-full rounded-2xl border p-8 flex flex-col ${p.featured ? 'border-chrome-200/70 bg-navy-900' : 'border-white/10 bg-navy-950'}`} data-testid={`offer-package-${i}`}>
              {p.featured && <span className="self-start text-[0.62rem] uppercase tracking-[0.2em] bg-white text-navy-950 font-bold rounded-full px-3 py-1 mb-5">{L(T.most_chosen)}</span>}
              <h3 className="font-display text-2xl text-white">{L(p.n)}</h3>
              <p className="mt-3 text-chrome-100 text-[0.95rem] leading-relaxed">{L(p.f)}</p>
              <ul className="mt-7 space-y-3 flex-1">
                {p.items.map((it, j) => (
                  <li key={j} className="flex gap-3 text-white text-[0.95rem]"><Check className="w-4 h-4 mt-1 text-chrome-200 flex-shrink-0" />{L(it)}</li>
                ))}
              </ul>
              <a href="#re-brief" className={`${p.featured ? 'pill' : 'pill-ghost'} mt-8 justify-center`} data-testid={`offer-package-cta-${i}`}>{L(T.offer_cta)}</a>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 text-chrome-300 text-sm">{L(T.packages_note)}</p>
    </section>
  );
};

export const Faq = () => {
  const L = useL();
  return (
    <section className="container-prose py-24 sm:py-32 grid lg:grid-cols-12 gap-10" data-testid="offer-faq">
      <div className="lg:col-span-4"><Head eyebrow={L(T.faq_eyebrow)} title="FAQ" /></div>
      <div className="lg:col-span-8 border-t border-white/10">
        {T.faqs.map((f, i) => (
          <details key={i} className="group border-b border-white/10 py-6" data-testid={`offer-faq-${i}`}>
            <summary className="flex justify-between gap-6 cursor-pointer list-none text-white text-lg">
              {L(f.q)}<Plus className="w-5 h-5 text-chrome-300 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" />
            </summary>
            <p className="mt-4 text-chrome-100 leading-relaxed">{L(f.a)}</p>
          </details>
        ))}
      </div>
    </section>
  );
};

const Field = ({ label, children }) => (
  <label className="block">
    <span className="text-[0.7rem] uppercase tracking-[0.2em] text-chrome-300 font-semibold">{label}</span>
    {children}
  </label>
);

const inputCls = 'mt-2 w-full rounded-xl bg-navy-950 border border-white/15 px-4 py-3 text-white placeholder:text-chrome-500 focus:outline-none focus:border-chrome-200 transition-colors';

export const BriefForm = () => {
  const L = useL();
  const { locale } = useI18n();
  const mountedAt = React.useRef(Date.now());
  const empty = { name: '', email: '', company: '', phone: '', type: L(T.types[0]), message: '', website: '' };
  const [f, setF] = React.useState(empty);
  const [status, setStatus] = React.useState('idle');
  const up = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    setStatus('sending');
    try {
      await createLead({
        name: f.name, email: f.email, company: f.company || null, phone: f.phone || null,
        interest: 'real-estate-marketing', message: `[${f.type}] ${f.message}`, locale,
        website: f.website, elapsed_ms: Date.now() - mountedAt.current,
      });
      setStatus('success');
      setF(empty);
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="re-brief" className="bg-navy-900 border-y border-white/10 py-24 sm:py-32 scroll-mt-20" data-testid="offer-brief">
      <div className="container-prose grid lg:grid-cols-12 gap-10 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <span className="eyebrow">{L(T.form_eyebrow)}</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white mt-5 leading-[1.08] tracking-tight">{L(T.form_title)}</h2>
          <p className="mt-6 text-chrome-100 leading-relaxed">{L(T.form_body)}</p>
        </Reveal>
        <form onSubmit={submit} className="lg:col-span-7 grid sm:grid-cols-2 gap-5" data-testid="offer-brief-form">
          <Field label={L(T.f_name)}><input required minLength={2} value={f.name} onChange={up('name')} className={inputCls} data-testid="offer-input-name" /></Field>
          <Field label={L(T.f_email)}><input required type="email" value={f.email} onChange={up('email')} className={inputCls} data-testid="offer-input-email" /></Field>
          <Field label={L(T.f_company)}><input value={f.company} onChange={up('company')} className={inputCls} data-testid="offer-input-company" /></Field>
          <Field label={L(T.f_phone)}><input value={f.phone} onChange={up('phone')} className={inputCls} data-testid="offer-input-phone" /></Field>
          <div className="sm:col-span-2">
            <Field label={L(T.f_type)}>
              <select value={f.type} onChange={up('type')} className={inputCls} data-testid="offer-input-type">
                {T.types.map((ty, i) => <option key={i} value={L(ty)}>{L(ty)}</option>)}
              </select>
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field label={L(T.f_message)}><textarea required minLength={5} rows={5} value={f.message} onChange={up('message')} className={inputCls} data-testid="offer-input-message" /></Field>
          </div>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={up('website')} className="sr-only" />
          <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center gap-4">
            <button type="submit" disabled={status === 'sending'} className="pill justify-center disabled:opacity-60" data-testid="offer-submit">
              {status === 'sending' ? L(T.f_sending) : L(T.f_send)}
            </button>
            {status === 'success' && <p className="text-chrome-100" data-testid="offer-success">{L(T.f_ok)}</p>}
            {status === 'error' && <p className="text-red-300" data-testid="offer-error">{L(T.f_err)}</p>}
          </div>
        </form>
      </div>
    </section>
  );
};
