import React from 'react';
import { Clock } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { localized } from '../../data/services';
import { BOOKING_TEXT } from '../../data/extras';
import { api } from '../../lib/api';

export const BCP47 = { it: 'it-IT', en: 'en-US', es: 'es-ES', fr: 'fr-FR', de: 'de-DE', pt: 'pt-PT', ru: 'ru-RU', zh: 'zh-CN', ar: 'ar-SA' };

const isoDay = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

function nextBusinessDays(n) {
  const out = [];
  const d = new Date();
  while (out.length < n) {
    if (d.getDay() !== 0 && d.getDay() !== 6) out.push(new Date(d));
    d.setDate(d.getDate() + 1);
  }
  return out;
}

export const DayPicker = ({ value, onChange }) => {
  const { locale } = useI18n();
  const days = React.useMemo(() => nextBusinessDays(15), []);
  const fmt = (d, o) => d.toLocaleDateString(BCP47[locale] || 'en-US', o);
  return (
    <div>
      <p className="card-kicker">{localized(BOOKING_TEXT.pick_day, locale)}</p>
      <div className="mt-4 -mx-6 px-6 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar">
        <div className="flex gap-2 w-max">
          {days.map((d) => {
            const id = isoDay(d);
            const on = value === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onChange(id)}
                data-testid={`booking-day-${id}`}
                className={`w-[4.6rem] py-3 flex flex-col items-center border transition-colors duration-200 ${on ? 'bg-white text-navy-800 border-white' : 'bg-white/[0.04] text-white border-white/15 hover:border-white/40'}`}
              >
                <span className="text-[0.68rem] uppercase opacity-70">{fmt(d, { weekday: 'short' })}</span>
                <span className="font-display text-2xl leading-tight">{d.getDate()}</span>
                <span className="text-[0.68rem] uppercase opacity-70">{fmt(d, { month: 'short' })}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const SlotPicker = ({ day, onPick }) => {
  const { locale } = useI18n();
  const L = (f) => localized(f, locale);
  const [slots, setSlots] = React.useState(null);

  React.useEffect(() => {
    let live = true;
    setSlots(null);
    api.get('/booking/slots', { params: { date: day } }).then((r) => live && setSlots(r.data.slots)).catch(() => live && setSlots([]));
    return () => { live = false; };
  }, [day]);

  return (
    <div className="mt-8" data-testid="booking-slots">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="card-kicker">{L(BOOKING_TEXT.pick_time)}</p>
        <p className="text-xs text-chrome-300 flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {L(BOOKING_TEXT.tz_note)}</p>
      </div>
      {slots === null && <p className="mt-4 text-sm text-chrome-300">{L(BOOKING_TEXT.loading)}</p>}
      {slots && slots.length === 0 && <p className="mt-4 text-sm text-chrome-300" data-testid="booking-no-slots">{L(BOOKING_TEXT.no_slots)}</p>}
      {slots && slots.length > 0 && (
        <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2">
          {slots.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onPick(s)}
              data-testid={`booking-slot-${s}`}
              className="py-3 text-sm font-semibold text-white bg-white/[0.04] border border-white/15 hover:bg-white hover:text-navy-800 transition-colors duration-200"
            >
              {new Date(s).toLocaleTimeString(BCP47[locale] || 'en-US', { hour: '2-digit', minute: '2-digit' })}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
