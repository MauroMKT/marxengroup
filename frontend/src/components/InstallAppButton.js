import React from 'react';
import { Download } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { localized } from '../data/services';
import { PWA_TEXT } from '../data/isoQuiz';

const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent);
const isStandalone = () =>
  window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

export const InstallAppButton = () => {
  const { locale } = useI18n();
  const [prompt, setPrompt] = React.useState(null);
  const [hint, setHint] = React.useState(false);
  const [installed, setInstalled] = React.useState(isStandalone());

  React.useEffect(() => {
    const onPrompt = (e) => {
      e.preventDefault();
      setPrompt(e);
    };
    const onInstalled = () => setInstalled(true);
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  if (installed || (!prompt && !isIOS())) return null;

  async function onClick() {
    if (prompt) {
      prompt.prompt();
      const { outcome } = await prompt.userChoice;
      if (outcome === 'accepted') setInstalled(true);
      setPrompt(null);
    } else {
      setHint((h) => !h);
    }
  }

  return (
    <div className="mt-6" data-testid="install-app-block">
      <button type="button" onClick={onClick} className="btn-secondary text-xs" data-testid="install-app-btn">
        <Download className="w-4 h-4" /> {localized(PWA_TEXT.install, locale)}
      </button>
      {hint && (
        <p className="mt-3 text-chrome-200 text-sm max-w-xs" data-testid="install-app-ios-hint">
          {localized(PWA_TEXT.ios_hint, locale)}
        </p>
      )}
    </div>
  );
};
