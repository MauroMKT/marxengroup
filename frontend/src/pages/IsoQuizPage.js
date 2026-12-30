import React from 'react';
import { useI18n } from '../i18n/I18nContext';
import { localized } from '../data/services';
import { QUIZ_TEXT, getQuestions, getLevel } from '../data/isoQuiz';
import Reveal from '../components/Reveal';
import SEOHead from '../components/SEOHead';
import { StandardPicker, QuestionStep } from '../components/isoQuiz/QuizSteps';
import { QuizResult } from '../components/isoQuiz/QuizResult';
import { QuizLeadForm } from '../components/isoQuiz/QuizLeadForm';

export default function IsoQuizPage() {
  const { t, locale } = useI18n();
  const [standard, setStandard] = React.useState(null);
  const [answers, setAnswers] = React.useState([]);
  const mountedAt = React.useRef(Date.now());

  const questions = standard ? getQuestions(standard) : [];
  const done = standard && answers.length === questions.length;
  const score = done ? Math.round((answers.reduce((a, b) => a + b, 0) / (questions.length * 2)) * 100) : 0;
  const level = done ? getLevel(score) : null;
  const gaps = done ? questions.filter((q, i) => answers[i] < 2) : [];

  const restart = () => {
    setStandard(null);
    setAnswers([]);
  };
  const back = () => (answers.length ? setAnswers((a) => a.slice(0, -1)) : setStandard(null));

  return (
    <main className="pt-32 pb-24" data-testid="iso-quiz-page">
      <SEOHead title={`${localized(QUIZ_TEXT.title, locale)}${t.meta.suffix}`} description={localized(QUIZ_TEXT.subtitle, locale)} />
      <section className="container-prose">
        <Reveal>
          <span className="eyebrow">{localized(QUIZ_TEXT.eyebrow, locale)}</span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white mt-8 leading-[1.04] max-w-4xl">
            {localized(QUIZ_TEXT.title, locale)}
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-8 max-w-2xl text-chrome-100 text-lg leading-relaxed">{localized(QUIZ_TEXT.subtitle, locale)}</p>
        </Reveal>
      </section>

      <section className="container-prose mt-20">
        {!standard && <StandardPicker onPick={setStandard} />}
        {standard && !done && (
          <QuestionStep
            question={questions[answers.length]}
            index={answers.length}
            total={questions.length}
            onAnswer={(v) => setAnswers((a) => [...a, v])}
            onBack={back}
          />
        )}
        {done && (
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7">
              <QuizResult standard={standard} score={score} level={level} gaps={gaps} onRestart={restart} />
            </div>
            <div className="lg:col-span-5">
              <QuizLeadForm
                quiz={{ standard, score, level: localized(level.name, 'it') }}
                mountedAt={mountedAt.current}
              />
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
