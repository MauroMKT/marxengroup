import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { localized } from '../../data/services';
import { ANSWERS, ISO_STANDARDS, QUIZ_TEXT } from '../../data/isoQuiz';

export const StandardPicker = ({ onPick }) => {
  const { locale } = useI18n();
  return (
    <div data-testid="iso-standard-picker">
      <span className="eyebrow">{localized(QUIZ_TEXT.choose, locale)}</span>
      <div className="mt-8 grid md:grid-cols-3 gap-5">
        {ISO_STANDARDS.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => onPick(s.id)}
            className="group text-start border border-white/15 bg-navy-900 p-8 hover:border-white/60 hover:-translate-y-1 transition-[transform,border-color] duration-300"
            data-testid={`iso-standard-${s.key}`}
          >
            <span className="text-chrome-300 text-xs tracking-[0.3em]">0{i + 1}</span>
            <p className="font-display text-3xl text-white mt-6">{s.id}</p>
            <p className="text-chrome-100 text-lg mt-2">{localized(s.name, locale)}</p>
            <p className="text-chrome-300 text-sm mt-4 leading-relaxed">{localized(s.desc, locale)}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export const QuestionStep = ({ question, index, total, onAnswer, onBack }) => {
  const { locale } = useI18n();
  return (
    <div data-testid="iso-question-step">
      <div className="flex items-center justify-between text-chrome-300 text-xs uppercase tracking-[0.28em]">
        <span data-testid="iso-question-counter">
          {localized(QUIZ_TEXT.question, locale)} {index + 1} {localized(QUIZ_TEXT.of, locale)} {total}
        </span>
        <button type="button" onClick={onBack} className="flex items-center gap-2 hover:text-white" data-testid="iso-quiz-back">
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" /> {localized(QUIZ_TEXT.back, locale)}
        </button>
      </div>
      <div className="mt-4 h-px bg-white/10">
        <div className="h-px bg-white transition-[width] duration-500" style={{ width: `${(index / total) * 100}%` }} />
      </div>
      <h2 key={question.id} className="font-display text-3xl md:text-5xl text-white mt-12 leading-tight max-w-4xl animate-fade-up">
        {localized(question.q, locale)}
      </h2>
      <div className="mt-12 flex flex-wrap gap-4">
        {ANSWERS.map((a) => (
          <button
            key={a.value}
            type="button"
            onClick={() => onAnswer(a.value)}
            className="btn-secondary min-w-[9rem]"
            data-testid={`iso-answer-${a.value}`}
          >
            {localized(a.label, locale)}
          </button>
        ))}
      </div>
    </div>
  );
};
