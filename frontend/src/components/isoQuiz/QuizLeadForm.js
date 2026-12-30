import React from 'react';
import { Send, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { localized } from '../../data/services';
import { QUIZ_TEXT } from '../../data/isoQuiz';
import { createLead } from '../../lib/api';

export const QuizLeadForm = ({ quiz, mountedAt }) => {
  const { t, locale } = useI18n();
  const [form, setForm] = React.useState({ name: '', email: '', company: '', notes: '' });
  const [honeypot, setHoneypot] = React.useState('');
  const [status, setStatus] = React.useState('idle');
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    try {
      await createLead({
        name: form.name,
        email: form.email,
        company: form.company || null,
        interest: 'sistemi-integrati-gestione',
        message: form.notes.trim() || localized(QUIZ_TEXT.default_message, locale),
        locale,
        quiz,
        website: honeypot,
        elapsed_ms: Date.now() - mountedAt,
      });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-white/15 bg-navy-900 p-10" data-testid="iso-lead-success">
        <CheckCircle2 className="w-10 h-10 text-chrome-200" strokeWidth={1.4} />
        <h3 className="font-display text-3xl text-white mt-6">{localized(QUIZ_TEXT.sent_title, locale)}</h3>
        <p className="mt-4 text-chrome-100 leading-relaxed">{localized(QUIZ_TEXT.sent_body, locale)}</p>
      </div>
    );
  }

  const label = 'block text-chrome-200 text-xs uppercase tracking-[0.28em] mb-2';
  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-white/10 bg-navy-900 p-6 sm:p-8 md:p-10 space-y-5" data-testid="iso-lead-form">
      <h3 className="font-display text-3xl text-white">{localized(QUIZ_TEXT.form_title, locale)}</h3>
      <p className="text-chrome-100 leading-relaxed">{localized(QUIZ_TEXT.form_body, locale)}</p>
      <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>
      <div>
        <label className={label}>{t.contact.name} *</label>
        <input required minLength={2} className="input-marxen" value={form.name} onChange={update('name')} data-testid="iso-lead-name" />
      </div>
      <div>
        <label className={label}>{t.contact.email} *</label>
        <input required type="email" className="input-marxen" value={form.email} onChange={update('email')} data-testid="iso-lead-email" />
      </div>
      <div>
        <label className={label}>{t.contact.company}</label>
        <input className="input-marxen" value={form.company} onChange={update('company')} data-testid="iso-lead-company" />
      </div>
      <div>
        <label className={label}>{localized(QUIZ_TEXT.notes, locale)}</label>
        <textarea rows={3} className="input-marxen resize-none" value={form.notes} onChange={update('notes')} data-testid="iso-lead-notes" />
      </div>
      {status === 'error' && (
        <p className="flex items-center gap-2 text-red-100 text-sm" data-testid="iso-lead-error">
          <AlertTriangle className="w-4 h-4" /> {localized(QUIZ_TEXT.error, locale)}
        </p>
      )}
      <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:opacity-50" data-testid="iso-lead-submit">
        {localized(status === 'sending' ? QUIZ_TEXT.sending : QUIZ_TEXT.send, locale)} <Send className="w-4 h-4" />
      </button>
    </form>
  );
};
