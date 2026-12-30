import React from 'react';
import { useI18n } from '../i18n/I18nContext';
import { ChevronDown, Globe } from 'lucide-react';

export default function LanguageSwitcher({ id = 'lang' }) {
  const { locale, setLocale, locales } = useI18n();
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);

  React.useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const current = locales.find((l) => l.code === locale) || locales[0];

  return (
    <div ref={ref} className="relative" data-testid={`language-switcher-${id}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 hover:border-white/40 transition-colors text-chrome-100 text-sm tracking-wider uppercase"
        data-testid={`language-switcher-button-${id}`}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <Globe className="w-4 h-4 opacity-70" />
        <span className="font-medium">{current.short}</span>
        <ChevronDown className={`w-4 h-4 opacity-70 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          className="absolute end-0 mt-2 w-56 glass z-50 py-2"
          role="listbox"
          data-testid={`language-switcher-menu-${id}`}
        >
          {locales.map((l) => (
            <button
              key={l.code}
              type="button"
              role="option"
              aria-selected={l.code === locale}
              onClick={() => {
                setLocale(l.code);
                setOpen(false);
              }}
              className={`w-full text-start px-4 py-2.5 text-sm flex items-center justify-between hover:bg-white/5 transition-colors ${
                l.code === locale ? 'text-white' : 'text-chrome-100'
              }`}
              data-testid={`language-option-${l.code}-${id}`}
            >
              <span>{l.label}</span>
              <span className="text-xs tracking-widest text-chrome-200/70">{l.short}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
