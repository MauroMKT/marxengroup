import React from 'react';
import { CalendarCheck, CheckCircle2, AlertTriangle, ArrowLeft } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { localized } from '../../data/services';
import { BOOKING_TEXT } from '../../data/extras';
import { api } from '../../lib/api';
import { DayPicker, SlotPicker, BCP47 } from './BookingPickers';

export const BookingWidget = ({ interest }) => {
  const { t, locale } = useI18n();
  const L = (f) => localized(f, locale);
  const [day, setDay] = React.useState(null);
  const [slot, setSlot] = React.useState(null);
  const [form, setForm] = React.useState({ name: '', email: '', company: '', notes: '' });
  const [honeypot, setHoneypot] = React.useState('');
  const [status, setStatus] = React.useState('idle');
  const [booked, setBooked] = React.useState(null);
  const mountedAt = React.useRef(Date.now());
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await api.post('/booking', {
        ...form,
        company: form.company || null,
        notes: form.notes || null,
        interest,
        locale,
        start: slot,
        website: honeypot,
        elapsed_ms: Date.now() - mountedAt.current,
      });
      setBooked(res.data);
      setStatus('success');
    } catch (err) {
      setStatus(err?.response?.status === 409 ? 'taken' : 'error');
      if (err?.response?.status === 409) setSlot(null);
    }
  }

  const whenLabel = (iso) => {
    const txt = new Date(iso).toLocaleString(BCP47[locale] || 'en-US', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
    return txt.charAt(0).toUpperCase() + txt.slice(1);
  };

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-white/15 bg-navy-900 p-8 sm:p-12" data-testid="booking-success">
        <CheckCircle2 className="w-10 h-10 text-chrome-200" strokeWidth={1.4} />
        <h3 className="font-display text-3xl text-white mt-6">{L(BOOKING_TEXT.done_title)}</h3>
        <p className="mt-3 text-white text-lg" data-testid="booking-success-when">{whenLabel(booked.start)}</p>
        <p className="mt-4 text-chrome-100 leading-relaxed max-w-lg">{L(BOOKING_TEXT.done_body)}</p>
      </div>
    );
  }

  const label = 'block text-chrome-200 text-xs uppercase tracking-[0.2em] mb-2';
  return (
    <div className="rounded-2xl border border-white/15 bg-navy-900 p-6 sm:p-10" data-testid="booking-widget">
      {!slot ? (
        <>
          <DayPicker value={day} onChange={(d) => { setDay(d); setStatus('idle'); }} />
          {day && <SlotPicker day={day} onPick={setSlot} />}
          {status === 'taken' && <p className="mt-4 text-sm text-red-100" data-testid="booking-taken">{L(BOOKING_TEXT.taken)}</p>}
        </>
      ) : (
        <form onSubmit={onSubmit} className="space-y-5" data-testid="booking-form">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/[0.04] p-4">
            <span className="flex items-center gap-3 text-white" data-testid="booking-selected">
              <CalendarCheck className="w-5 h-5 text-chrome-200" /> {whenLabel(slot)}
            </span>
            <button type="button" onClick={() => setSlot(null)} className="flex items-center gap-2 text-xs text-chrome-200 hover:text-white uppercase tracking-[0.2em]" data-testid="booking-change">
              <ArrowLeft className="w-4 h-4 rtl:rotate-180" /> {L(BOOKING_TEXT.change)}
            </button>
          </div>
          <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
            <input type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <div><label className={label}>{t.contact.name} *</label><input required minLength={2} className="input-marxen" value={form.name} onChange={update('name')} data-testid="booking-name" /></div>
            <div><label className={label}>{t.contact.email} *</label><input required type="email" className="input-marxen" value={form.email} onChange={update('email')} data-testid="booking-email" /></div>
          </div>
          <div><label className={label}>{t.contact.company}</label><input className="input-marxen" value={form.company} onChange={update('company')} data-testid="booking-company" /></div>
          <div><label className={label}>{L(BOOKING_TEXT.notes)}</label><textarea rows={3} className="input-marxen resize-none" value={form.notes} onChange={update('notes')} data-testid="booking-notes" /></div>
          {status === 'error' && (
            <p className="flex items-center gap-2 text-red-100 text-sm" data-testid="booking-error"><AlertTriangle className="w-4 h-4" /> {L(BOOKING_TEXT.error)}</p>
          )}
          <button type="submit" disabled={status === 'sending'} className="btn-primary w-full sm:w-auto disabled:opacity-50" data-testid="booking-submit">
            {L(status === 'sending' ? BOOKING_TEXT.sending : BOOKING_TEXT.confirm)}
          </button>
        </form>
      )}
    </div>
  );
};
