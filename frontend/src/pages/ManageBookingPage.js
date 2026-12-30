import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CalendarX2, CalendarCheck } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { localized } from '../data/services';
import { MANAGE_TEXT } from '../data/extras';
import { api } from '../lib/api';
import { DayPicker, SlotPicker, BCP47 } from '../components/booking/BookingPickers';

export default function ManageBookingPage() {
  const { token } = useParams();
  const { locale } = useI18n();
  const L = (f) => localized(f, locale);
  const [b, setB] = React.useState(undefined);
  const [mode, setMode] = React.useState('view');
  const [day, setDay] = React.useState(null);
  const [err, setErr] = React.useState(null);

  React.useEffect(() => {
    api.get(`/booking/manage/${token}`).then((r) => setB(r.data)).catch(() => setB(null));
  }, [token]);

  const when = (iso) => {
    const t = new Date(iso).toLocaleString(BCP47[locale] || 'en-US', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
    return t.charAt(0).toUpperCase() + t.slice(1);
  };
  const cancel = async () => {
    await api.post(`/booking/manage/${token}/cancel`);
    setB((x) => ({ ...x, status: 'cancelled' }));
    setMode('view');
  };
  const move = async (start) => {
    setErr(null);
    try {
      const r = await api.post(`/booking/manage/${token}/reschedule`, { start });
      setB((x) => ({ ...x, ...r.data }));
      setMode('moved');
    } catch (e) {
      setErr(e?.response?.status === 409 ? L(MANAGE_TEXT.taken) : L(MANAGE_TEXT.error));
    }
  };

  return (
    <main className="pt-32 pb-24 container-prose max-w-3xl" data-testid="manage-booking-page">
      <span className="eyebrow">{L(MANAGE_TEXT.eyebrow)}</span>
      {b === null && <h1 className="font-display text-4xl text-white mt-6" data-testid="manage-not-found">{L(MANAGE_TEXT.not_found)}</h1>}
      {b && (
        <>
          <h1 className="font-display text-4xl sm:text-5xl text-white mt-6 leading-tight">{L(MANAGE_TEXT.title)}</h1>
          <div className="mt-10 border border-white/15 bg-navy-900 p-6 sm:p-8">
            <p className="card-kicker">{b.status === 'cancelled' ? L(MANAGE_TEXT.cancelled) : L(MANAGE_TEXT.current)}</p>
            <p className={`mt-3 text-xl sm:text-2xl ${b.status === 'cancelled' ? 'text-chrome-300 line-through' : 'text-white'}`} data-testid="manage-when">{when(b.start)}</p>
            <p className="mt-2 text-xs text-chrome-300">{Intl.DateTimeFormat().resolvedOptions().timeZone}</p>
            {b.status === 'cancelled' && (
              <Link to="/services#book-call" className="mt-6 btn-secondary" data-testid="manage-rebook">{L(MANAGE_TEXT.rebook)}</Link>
            )}
            {mode === 'moved' && <p className="mt-4 text-chrome-100" data-testid="manage-moved">{L(MANAGE_TEXT.moved)}</p>}
            {b.status === 'active' && mode !== 'pick' && (
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <button type="button" className="btn-primary" onClick={() => setMode('pick')} data-testid="manage-reschedule-btn"><CalendarCheck className="w-4 h-4" /> {L(MANAGE_TEXT.reschedule)}</button>
                <button type="button" className="btn-secondary" onClick={() => setMode('confirm')} data-testid="manage-cancel-btn"><CalendarX2 className="w-4 h-4" /> {L(MANAGE_TEXT.cancel)}</button>
              </div>
            )}
            {mode === 'confirm' && b.status === 'active' && (
              <div className="mt-6 border-t border-white/10 pt-6">
                <p className="text-chrome-100">{L(MANAGE_TEXT.confirm_q)}</p>
                <button type="button" className="mt-4 btn-primary" onClick={cancel} data-testid="manage-cancel-confirm">{L(MANAGE_TEXT.confirm_yes)}</button>
              </div>
            )}
          </div>
          {mode === 'pick' && (
            <div className="mt-6 border border-white/15 bg-navy-900 p-6 sm:p-8" data-testid="manage-picker">
              <DayPicker value={day} onChange={setDay} />
              {day && <SlotPicker day={day} onPick={move} />}
              {err && <p className="mt-4 text-sm text-red-100" data-testid="manage-error">{err}</p>}
            </div>
          )}
        </>
      )}
    </main>
  );
}
