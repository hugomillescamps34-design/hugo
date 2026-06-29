import React, { useState, useEffect, useRef, useCallback } from 'react';
import confetti from 'canvas-confetti';
import HeartDisplay from '../components/HeartDisplay';
import { FloatingXPLayer, useFloatingXP } from '../components/FloatingXP';
import { getRandomQuestions } from '../data/questions';
import { XP_REWARDS, formatDuration } from '../utils/gameUtils';

const SESSION_Q = 10;
const SESSION_TIME = 90; // seconds per question

export default function TrainingScreen({ user, progress, settings, onSessionEnd, onNavigate, addXP, loseHeart, recordSession }) {
  const [questions] = useState(() => getRandomQuestions(settings?.questionsPerSession || SESSION_Q));
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showExpl, setShowExpl] = useState(false);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [xpThisSession, setXpThisSession] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [hearts, setHearts] = useState(user?.hearts ?? 3);
  const [timeLeft, setTimeLeft] = useState(SESSION_TIME);
  const [startTime] = useState(Date.now());
  const [questionAnim, setQuestionAnim] = useState('');
  const [shakeOption, setShakeOption] = useState(null);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [sessionDone, setSessionDone] = useState(false);
  const [wrongQuestions, setWrongQuestions] = useState([]);
  const [showReview, setShowReview] = useState(false);
  const timerRef = useRef(null);
  const sessionStartRef = useRef(Date.now());
  const { floaters, spawnXP } = useFloatingXP();

  const current = questions[qIndex];
  const total = questions.length;
  const showTimer = settings?.showTimer !== false;
  const timerPct = (timeLeft / SESSION_TIME) * 100;
  const timerClass = timerPct > 50 ? 'timer-bar-green' : timerPct > 20 ? 'timer-bar-yellow' : 'timer-bar-red';

  // Timer
  useEffect(() => {
    if (!showTimer || selected || sessionDone) return;
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          handleAnswer('__timeout__');
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [qIndex, selected, sessionDone, showTimer]);

  const handleAnswer = useCallback((optionId) => {
    if (selected) return;
    clearInterval(timerRef.current);
    setSelected(optionId);

    const isCorrect = optionId === current.answer && optionId !== '__timeout__';

    if (isCorrect) {
      const newCombo = combo + 1;
      setCombo(newCombo);
      setMaxCombo(m => Math.max(m, newCombo));
      setCorrectCount(c => c + 1);

      const baseXP = XP_REWARDS.correctAnswer;
      const bonusXP = XP_REWARDS.comboBonus(newCombo);
      const totalXP = baseXP + bonusXP;
      setXpThisSession(x => x + totalXP);
      addXP(totalXP);

      // Spawn floating XP
      const btn = document.getElementById(`option-${optionId}`);
      if (btn) {
        const rect = btn.getBoundingClientRect();
        spawnXP(totalXP, rect.left + rect.width / 2, rect.top);
      }
    } else {
      setCombo(0);
      setWrongCount(w => w + 1);
      setWrongQuestions(wq => [...wq, { ...current, userAnswer: optionId }]);

      if (optionId !== '__timeout__') {
        setShakeOption(optionId);
        setTimeout(() => setShakeOption(null), 500);
      }

      const newHearts = Math.max(0, hearts - 1);
      setHearts(newHearts);
      loseHeart();

      if (newHearts === 0) {
        setTimeout(() => endSession(correctCount, total), 1200);
        return;
      }
    }
    setShowExpl(true);
  }, [selected, current, combo, hearts, correctCount, total]);

  const handleNext = () => {
    setShowExpl(false);
    setSelected(null);
    setTimeLeft(SESSION_TIME);

    const nextIdx = qIndex + 1;
    if (nextIdx >= total) {
      endSession(correctCount + (selected === current.answer ? 1 : 0), total);
      return;
    }

    setQuestionAnim('animate-slide-out-left');
    setTimeout(() => {
      setQIndex(nextIdx);
      setQuestionAnim('animate-slide-in-right');
      setTimeout(() => setQuestionAnim(''), 400);
    }, 350);
  };

  const endSession = (correct, tot) => {
    const duration = Math.floor((Date.now() - sessionStartRef.current) / 1000);
    const isPerfect = correct === tot;
    let finalXP = xpThisSession + XP_REWARDS.sessionComplete;
    if (isPerfect) finalXP += XP_REWARDS.perfectSession;

    if (isPerfect) {
      confetti({ particleCount: 200, spread: 100, origin: { y: 0.5 }, colors: ['#14B8A6','#F97316','#FBBF24','#fff'] });
      setShowLevelUp(true);
      setTimeout(() => setShowLevelUp(false), 3000);
    }

    addXP(XP_REWARDS.sessionComplete + (isPerfect ? XP_REWARDS.perfectSession : 0));
    recordSession({ correct, total: tot, xpEarned: finalXP, duration, isPerfect, maxCombo });
    setSessionDone(true);
  };

  const multiplier = combo >= 5 ? 2.5 : combo >= 3 ? 2 : combo >= 2 ? 1.5 : 1;

  if (showReview) {
    return <ReviewScreen wrong={wrongQuestions} onBack={() => setShowReview(false)} onNavigate={onNavigate} />;
  }

  if (sessionDone) {
    return <SessionEndScreen
      correct={correctCount} total={total} xp={xpThisSession} maxCombo={maxCombo}
      duration={Math.floor((Date.now() - sessionStartRef.current) / 1000)}
      wrongCount={wrongCount} wrongQuestions={wrongQuestions}
      onReview={() => setShowReview(true)} onAgain={() => onNavigate('training')} onHub={() => onNavigate('dashboard')}
    />;
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#0F1B2D' }}>
      <FloatingXPLayer floaters={floaters} />
      {showLevelUp && <LevelUpOverlay />}

      {/* Header */}
      <div className="px-4 pt-safe pt-4 pb-3 shrink-0">
        <div className="flex items-center justify-between mb-3">
          <button onClick={() => onNavigate('dashboard')} className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(255,255,255,0.08)' }}>
            <span className="text-white text-lg">←</span>
          </button>

          <div className="flex items-center gap-3">
            {combo >= 2 && (
              <div className="animate-combo-pop flex items-center gap-1 px-3 py-1 rounded-full"
                style={{ background: 'rgba(249,115,22,0.2)', border: '1px solid rgba(249,115,22,0.5)' }}>
                <span className="text-orange-400 font-black text-sm">🔥 Combo x{combo}</span>
              </div>
            )}
            {multiplier > 1 && (
              <span className="text-xs text-yellow-400 font-bold">×{multiplier} XP</span>
            )}
          </div>

          <HeartDisplay hearts={hearts} />
        </div>

        {/* Progress + Timer */}
        <div className="flex items-center gap-3 mb-2">
          <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
            <div className="h-full rounded-full transition-all duration-500 xp-bar-fill"
              style={{ width: `${(qIndex / total) * 100}%` }} />
          </div>
          <span className="text-slate-400 text-xs shrink-0">{qIndex + 1}/{total}</span>
        </div>

        {showTimer && (
          <div className="h-2 w-full rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
            <div
              className={`h-full rounded-full transition-all duration-1000 ${timerClass} ${timerPct < 20 ? 'animate-timer-pulse' : ''}`}
              style={{ width: `${timerPct}%` }}
            />
          </div>
        )}
      </div>

      {/* Question area */}
      <div className={`flex-1 px-4 overflow-y-auto ${questionAnim}`}>
        {/* Passage (Part 6/7) */}
        {current.passage && (
          <div className="glass-card rounded-2xl p-4 mb-3 max-h-48 overflow-y-auto">
            <div className="text-xs text-orange-400 font-semibold mb-2 uppercase tracking-wider">
              📄 {current.passageTitle}
            </div>
            <p className="text-slate-300 text-xs leading-relaxed whitespace-pre-line">{current.passage}</p>
          </div>
        )}

        {/* Question */}
        <div className="glass-card rounded-2xl p-4 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
              style={{ background: 'rgba(20,184,166,0.15)', color: '#14B8A6' }}>
              Part {current.part}
            </span>
            <span className="text-xs text-slate-500">{current.categoryLabel || current.category}</span>
            <span className="ml-auto text-xs text-slate-600">{'⭐'.repeat(current.difficulty)}</span>
          </div>
          <p className="text-white text-base leading-relaxed font-medium">{current.question}</p>
        </div>

        {/* Options */}
        <div className="space-y-2.5 mb-4">
          {current.options.map(opt => {
            let cls = 'option-btn';
            if (selected) {
              if (opt.id === current.answer) cls += ' correct';
              else if (opt.id === selected) cls += ' wrong';
            }
            const isShaking = shakeOption === opt.id;

            return (
              <button
                key={opt.id}
                id={`option-${opt.id}`}
                onClick={() => handleAnswer(opt.id)}
                disabled={!!selected}
                className={`${cls} w-full p-3.5 rounded-xl flex gap-3 items-start ${isShaking ? 'animate-shake' : ''}`}
              >
                <span className="w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm shrink-0 mt-0.5"
                  style={{ background: 'rgba(255,255,255,0.08)', color: '#94A3B8' }}>
                  {opt.id}
                </span>
                <span className="text-white text-sm flex-1 leading-relaxed">{opt.text}</span>
                {selected && opt.id === current.answer && <span className="text-green-400 shrink-0">✓</span>}
                {selected && opt.id === selected && opt.id !== current.answer && <span className="text-red-400 shrink-0">✗</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Explanation panel */}
      {showExpl && (
        <div className="animate-slide-up shrink-0 px-4 pb-6 pt-2" style={{ background: 'rgba(15,27,45,0.98)' }}>
          <div className="rounded-2xl p-4 mb-3" style={{
            background: selected === current.answer ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.1)',
            border: `1px solid ${selected === current.answer ? '#10B981' : '#EF4444'}`,
          }}>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-lg">{selected === current.answer ? '✅' : '❌'}</span>
              <span className="font-bold text-sm" style={{ color: selected === current.answer ? '#10B981' : '#EF4444' }}>
                {selected === current.answer ? 'Bonne réponse !' : `Réponse correcte : ${current.answer}`}
              </span>
              {selected === current.answer && xpThisSession > 0 && (
                <span className="ml-auto text-teal-400 font-bold text-sm">+{XP_REWARDS.correctAnswer + XP_REWARDS.comboBonus(combo)} XP</span>
              )}
            </div>
            <p className="text-slate-300 text-xs leading-relaxed" dangerouslySetInnerHTML={{ __html: current.explanation.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>') }} />
            {current.grammarPoint && (
              <p className="text-teal-400 text-xs mt-2 font-medium">💡 {current.grammarPoint}</p>
            )}
          </div>
          <button
            onClick={handleNext}
            className="w-full py-4 rounded-2xl font-bold text-white text-base"
            style={{ background: 'linear-gradient(135deg,#14B8A6,#0EA5E9)' }}
          >
            {qIndex + 1 >= total ? 'Voir les résultats 🏁' : 'Continuer →'}
          </button>
        </div>
      )}
    </div>
  );
}

function SessionEndScreen({ correct, total, xp, maxCombo, duration, wrongCount, wrongQuestions, onReview, onAgain, onHub }) {
  const isPerfect = correct === total;
  const accuracy = Math.round((correct / total) * 100);

  return (
    <div className="min-h-screen flex flex-col items-center px-5 pt-safe pt-8 pb-10" style={{ background: '#0F1B2D' }}>
      <div className="text-6xl mb-4 animate-bounce-in">{isPerfect ? '🏆' : correct >= total * 0.7 ? '🎯' : '📚'}</div>
      <h1 className="text-2xl font-black text-white mb-1">
        {isPerfect ? 'Session parfaite !' : 'Session terminée !'}
      </h1>
      <p className="text-slate-400 text-sm mb-8">{formatDuration(duration)} · {correct}/{total} correctes</p>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 w-full mb-6">
        <StatCard icon="🎯" label="Précision" value={`${accuracy}%`} color="#14B8A6" />
        <StatCard icon="⚡" label="XP gagnés" value={`+${xp}`} color="#F97316" />
        <StatCard icon="🔥" label="Meilleur combo" value={`×${maxCombo}`} color="#F59E0B" />
        <StatCard icon="⏱" label="Durée" value={formatDuration(duration)} color="#0EA5E9" />
      </div>

      {isPerfect && (
        <div className="w-full glass-card rounded-2xl p-4 mb-4 text-center"
          style={{ border: '1px solid rgba(20,184,166,0.4)', background: 'rgba(20,184,166,0.08)' }}>
          <div className="text-2xl mb-1">⭐</div>
          <p className="text-teal-400 font-bold">+{50} XP bonus — Session parfaite !</p>
        </div>
      )}

      <div className="space-y-3 w-full">
        <button onClick={onAgain}
          className="w-full py-4 rounded-2xl font-black text-white animate-pulse-glow"
          style={{ background: 'linear-gradient(135deg,#14B8A6,#0EA5E9)' }}>
          ⚡ Encore une session
        </button>
        {wrongCount > 0 && (
          <button onClick={onReview}
            className="w-full py-3.5 rounded-2xl font-bold text-white"
            style={{ background: 'rgba(239,68,68,0.2)', border: '1px solid rgba(239,68,68,0.4)' }}>
            📖 Revoir mes {wrongCount} erreur{wrongCount > 1 ? 's' : ''}
          </button>
        )}
        <button onClick={onHub}
          className="w-full py-3.5 rounded-2xl font-bold text-slate-400"
          style={{ background: 'rgba(255,255,255,0.05)' }}>
          ← Retour au hub
        </button>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color }) {
  return (
    <div className="glass-card rounded-2xl p-4 text-center">
      <div className="text-2xl mb-1">{icon}</div>
      <div className="text-xl font-black" style={{ color }}>{value}</div>
      <div className="text-slate-400 text-xs">{label}</div>
    </div>
  );
}

function ReviewScreen({ wrong, onBack }) {
  return (
    <div className="min-h-screen pb-10 overflow-y-auto" style={{ background: '#0F1B2D' }}>
      <div className="px-5 pt-safe pt-6 pb-4 flex items-center gap-3">
        <button onClick={onBack} className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(255,255,255,0.08)' }}>←</button>
        <h1 className="text-white font-black text-xl">Mes erreurs</h1>
      </div>
      <div className="px-5 space-y-4">
        {wrong.map((q, i) => (
          <div key={i} className="glass-card rounded-2xl p-4" style={{ border: '1px solid rgba(239,68,68,0.2)' }}>
            <p className="text-white text-sm mb-2 font-medium">{q.question}</p>
            {q.options.map(o => (
              <div key={o.id} className="text-xs py-1.5 px-3 rounded-lg mb-1.5 flex gap-2"
                style={{
                  background: o.id === q.answer ? 'rgba(16,185,129,0.15)' : o.id === q.userAnswer ? 'rgba(239,68,68,0.12)' : 'rgba(255,255,255,0.03)',
                  color: o.id === q.answer ? '#10B981' : o.id === q.userAnswer ? '#EF4444' : '#94A3B8',
                }}>
                <strong>{o.id}.</strong> {o.text}
                {o.id === q.answer && ' ✓'}
                {o.id === q.userAnswer && o.id !== q.answer && ' ✗ (votre réponse)'}
              </div>
            ))}
            <div className="mt-3 p-3 rounded-xl text-xs text-slate-300 leading-relaxed"
              style={{ background: 'rgba(20,184,166,0.08)' }}
              dangerouslySetInnerHTML={{ __html: q.explanation.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>') }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function LevelUpOverlay() {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
      <div className="animate-level-up-flash text-center">
        <div className="text-8xl mb-4">🌟</div>
        <div className="text-4xl font-black text-white">NIVEAU SUPÉRIEUR !</div>
        <div className="text-teal-400 text-xl mt-2">+1 niveau débloqué</div>
      </div>
    </div>
  );
}
