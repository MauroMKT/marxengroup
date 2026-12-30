import React from 'react';
import { RotateCcw, ArrowRight } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { localized } from '../../data/services';
import { QUIZ_TEXT } from '../../data/isoQuiz';

export const QuizResult = ({ standard, score, level, gaps, onRestart }) => {
  const { locale } = useI18n();
  return (
    <div data-testid="iso-quiz-result">
      <span className="eyebrow">{standard} · {localized(QUIZ_TEXT.score, locale)}</span>
      <div className="mt-8 flex flex-wrap items-end gap-8">
        <p className="font-display text-8xl md:text-9xl text-white leading-none" data-testid="iso-quiz-score">
          {score}<span className="text-chrome-300 text-5xl">%</span>
        </p>
        <div className="pb-3">
          <p className="font-display text-3xl text-white" data-testid="iso-quiz-level">{localized(level.name, locale)}</p>
          <p className="mt-3 text-chrome-100 max-w-lg leading-relaxed">{localized(level.body, locale)}</p>
        </div>
      </div>
      <div className="mt-14">
        <p className="text-chrome-200 text-xs uppercase tracking-[0.28em]">{localized(QUIZ_TEXT.priorities, locale)}</p>
        <ul className="mt-6 space-y-4" data-testid="iso-quiz-gaps">
          {gaps.length === 0 && <li className="text-chrome-100">{localized(QUIZ_TEXT.no_gaps, locale)}</li>}
          {gaps.map((g) => (
            <li key={g.id} className="flex gap-4 text-chrome-100 leading-relaxed">
              <ArrowRight className="w-4 h-4 mt-1.5 flex-shrink-0 text-chrome-300 rtl:rotate-180" />
              {localized(g.tip, locale)}
            </li>
          ))}
        </ul>
      </div>
      <button type="button" onClick={onRestart} className="mt-10 flex items-center gap-2 text-chrome-200 text-xs uppercase tracking-[0.28em] hover:text-white" data-testid="iso-quiz-restart">
        <RotateCcw className="w-4 h-4" /> {localized(QUIZ_TEXT.restart, locale)}
      </button>
    </div>
  );
};
