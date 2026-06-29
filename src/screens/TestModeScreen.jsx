import React, { useState, useEffect, useRef } from 'react';
import { allQuestions } from '../data/questions';
import { estimateToeicScore, getCECRL } from '../utils/gameUtils';
import AnimatedCounter from '../components/AnimatedCounter';

const TEST_DURATION = 75 * 60; // 75 minutes in seconds
const TEST_QUESTIONS_COUNT = 50;

function shuffleSlice(arr, n) {
  return [...arr].sort(() => Math.random() - 0.5).slice(0, n);
}

export default function TestModeScreen({ onNavigate, addXP, recordSession }) {
  const [started, setStarted] = useState(false);
  const [questions] = useState(() => shuffleSlice(allQuestions, TEST_QUESTIONS_COUNT));
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(TEST_DURATION);
  const [done, setDone] = useState(false);
  const [results, setResults] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!started || done) return;
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(timerRef.current); finishTest(); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [started, done]);

  const handleSelect = (optId) => {
    setAnswers(prev => ({ ...prev, [qIndex]: optId }));
  };

  const handleNext = () => {
    if (qIndex + 1 >= questions.length) finishTest();
    else setQIndex(i => i + 1);
  };

  const handlePrev = () => setQIndex(i => Math.max(0, i - 1));

  const finishTest = () => {
    clearInterval(timerRef.current);
    let correct = 0;
    const byPart = { 5: { total: 0, correct: 0 }, 6: { total: 0, correct: 0 }, 7: { total: 0, correct: 0 } };
    questions.forEach((q, i) => {
      const p = q.part;
      byPart[p].total++;
      if (answers[i] === q.answer) { correct++; byPart[p].correct++; }
    });
    const accuracy = correct / questions.length;
    const score = estimateToeicScore(accuracy, questions.length);
    setResults({ correct, total: questions.length, score, byPart, timeSpent: TEST_DURATION - timeLeft });
    setDone(true);
    addXP(300);
    recordSession({ correct, total: questions.length, xpEarned: 300, duration: TEST_DURATION - timeLeft, isTest: true, isPerfect: false });
  };

  const mm = Math.floor(timeLeft / 60).toString().padStart(2, '0');
  const ss = (timeLeft % 60).toString().padStart(2, '0');
  const isUrgent = timeLeft < 300;

  if (!started) return <IntroScreen onStart={() => setStarted(true)} onBack={() => onNavigate('dashboard')} />;

  if (done && results) return <ResultsScreen results={results} questions={questions} answers={answers} onNavigate={onNavigate} />;

  const current = questions[qIndex];

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#0F1B2D' }}>
      {/* Header */}
      <div className="px-4 pt-safe pt-4 pb-3 shrink-0">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-slate-400 text-sm font-medium">{qIndex + 1} / {questions.length}</span>
          </div>
          <div className={`font-mono text-2xl font-black ${isUrgent ? 'text-red-400 animate-timer-pulse' : 'text-white'}`}>
            {mm}:{ss}
          </div>
          <button onClick={finishTest}
            className="px-3 py-1.5 rounded-xl text-xs font-bold text-orange-400"
            style={{ background: 'rgba(249,115,22,0.15)', border: '1px solid rgba(249,115,22,0.3)' }}>
            Terminer
          </button>
        </div>
        <div className="w-full h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
          <div className="h-full rounded-full xp-bar-fill" style={{ width: `${(qIndex / questions.length) * 100}%` }} />
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 px-4 overflow-y-auto">
        {current.passage && (
          <div className="glass-card rounded-2xl p-4 mb-3 max-h-48 overflow-y-auto">
            <div className="text-xs text-orange-400 font-semibold mb-2 uppercase tracking-wider">
              📄 {current.passageTitle}
            </div>
            <p className="text-slate-300 text-xs leading-relaxed whitespace-pre-line">{current.passage}</p>
          </div>
        )}

        <div className="glass-card rounded-2xl p-4 mb-4">
          <div className="flex gap-2 mb-2">
            <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
              style={{ background: 'rgba(20,184,166,0.15)', color: '#14B8A6' }}>Part {current.part}</span>
          </div>
          <p className="text-white text-base leading-relaxed">{current.question}</p>
        </div>

        <div className="space-y-2.5 mb-4">
          {current.options.map(opt => {
            const isSelected = answers[qIndex] === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => handleSelect(opt.id)}
                className={`option-btn w-full p-3.5 rounded-xl flex gap-3 items-start ${isSelected ? 'selected' : ''}`}
              >
                <span className="w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm shrink-0"
                  style={{
                    background: isSelected ? 'rgba(20,184,166,0.3)' : 'rgba(255,255,255,0.08)',
                    color: isSelected ? '#14B8A6' : '#94A3B8',
                    border: isSelected ? '2px solid #14B8A6' : '2px solid transparent',
                  }}>
                  {opt.id}
                </span>
                <span className="text-white text-sm">{opt.text}</span>
              </button>
            );
          })}
        </div>

        {/* Quick nav dots */}
        <div className="flex flex-wrap gap-1 pb-4">
          {questions.map((_, i) => (
            <button
              key={i}
              onClick={() => setQIndex(i)}
              className="w-6 h-6 rounded text-xs font-bold transition-all"
              style={{
                background: i === qIndex ? '#14B8A6' : answers[i] ? 'rgba(20,184,166,0.3)' : 'rgba(255,255,255,0.06)',
                color: i === qIndex || answers[i] ? 'white' : '#64748B',
              }}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="px-4 pb-6 flex gap-3 shrink-0">
        <button onClick={handlePrev} disabled={qIndex === 0}
          className="flex-1 py-3.5 rounded-xl font-bold text-slate-400 disabled:opacity-30"
          style={{ background: 'rgba(255,255,255,0.06)' }}>
          ← Précédent
        </button>
        <button onClick={handleNext}
          className="flex-1 py-3.5 rounded-xl font-bold text-white"
          style={{ background: 'linear-gradient(135deg,#14B8A6,#0EA5E9)' }}>
          {qIndex + 1 >= questions.length ? 'Terminer 🏁' : 'Suivant →'}
        </button>
      </div>
    </div>
  );
}

function IntroScreen({ onStart, onBack }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-5 pb-10" style={{ background: '#0F1B2D' }}>
      <div className="text-6xl mb-4">📝</div>
      <h1 className="text-2xl font-black text-white mb-2">Mode Test</h1>
      <p className="text-slate-400 text-center text-sm mb-8">Simulation des conditions réelles du TOEIC Reading.</p>

      <div className="w-full glass-card rounded-2xl p-5 mb-6 space-y-3">
        {[
          ['📋', '50 questions', 'Mix Part 5, 6 et 7'],
          ['⏱', '75 minutes', 'Chrono visible en temps réel'],
          ['🚫', 'Sans correction', 'Pas d\'explication pendant le test'],
          ['📊', 'Score /990', 'Résultats détaillés à la fin'],
        ].map(([icon, title, desc]) => (
          <div key={title} className="flex items-center gap-3">
            <span className="text-2xl">{icon}</span>
            <div>
              <p className="text-white font-semibold text-sm">{title}</p>
              <p className="text-slate-400 text-xs">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      <button onClick={onStart}
        className="w-full py-4 rounded-2xl font-black text-white text-lg mb-3 animate-pulse-glow"
        style={{ background: 'linear-gradient(135deg,#F97316,#FBBF24)' }}>
        Démarrer le test →
      </button>
      <button onClick={onBack} className="text-slate-400 text-sm py-2">Annuler</button>
    </div>
  );
}

function ResultsScreen({ results, questions, answers, onNavigate }) {
  const { correct, total, score, byPart, timeSpent } = results;
  const mm = Math.floor(timeSpent / 60), ss = timeSpent % 60;

  return (
    <div className="min-h-screen pb-10 overflow-y-auto" style={{ background: '#0F1B2D' }}>
      <div className="px-5 pt-safe pt-8 text-center mb-6">
        <div className="text-5xl mb-3">🎓</div>
        <h1 className="text-2xl font-black text-white">Résultats du test</h1>
        <p className="text-slate-400 text-sm mt-1">Temps utilisé : {mm}m {ss}s</p>
      </div>

      <div className="px-5 space-y-4">
        {/* Score principal */}
        <div className="glass-card rounded-3xl p-6 text-center"
          style={{ background: 'linear-gradient(135deg,rgba(20,184,166,0.12),rgba(14,165,233,0.08))' }}>
          <p className="text-slate-400 text-xs uppercase tracking-wider mb-2">Score TOEIC estimé</p>
          <AnimatedCounter value={score} duration={2000} className="text-6xl font-black text-white" />
          <span className="text-slate-400 text-xl"> / 990</span>
          <div className="flex justify-center mt-2">
            <span className="text-xs px-3 py-1 rounded-full font-bold" style={{ background: 'rgba(20,184,166,0.2)', color: '#14B8A6' }}>
              {getCECRL(score)}
            </span>
          </div>
        </div>

        {/* By part */}
        <div className="glass-card rounded-2xl p-4">
          <h3 className="text-white font-bold mb-3">Résultats par partie</h3>
          {Object.entries(byPart).map(([part, data]) => (
            data.total > 0 && (
              <div key={part} className="flex items-center gap-3 mb-3">
                <span className="text-sm font-bold text-slate-400 w-14 shrink-0">Part {part}</span>
                <div className="flex-1 h-3 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                  <div className="h-full rounded-full xp-bar-fill"
                    style={{ width: `${(data.correct / data.total) * 100}%` }} />
                </div>
                <span className="text-white text-sm font-bold w-12 text-right shrink-0">
                  {data.correct}/{data.total}
                </span>
              </div>
            )
          ))}
        </div>

        {/* Récap */}
        <div className="grid grid-cols-2 gap-3">
          <div className="glass-card rounded-2xl p-4 text-center">
            <div className="text-2xl font-black text-teal-400">{correct}</div>
            <div className="text-slate-400 text-xs">Correctes</div>
          </div>
          <div className="glass-card rounded-2xl p-4 text-center">
            <div className="text-2xl font-black text-red-400">{total - correct}</div>
            <div className="text-slate-400 text-xs">Incorrectes</div>
          </div>
        </div>

        <button onClick={() => onNavigate('dashboard')}
          className="w-full py-4 rounded-2xl font-black text-white"
          style={{ background: 'linear-gradient(135deg,#14B8A6,#0EA5E9)' }}>
          ← Retour au hub
        </button>
      </div>
    </div>
  );
}
