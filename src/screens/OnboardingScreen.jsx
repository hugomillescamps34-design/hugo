import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { positioningQuestions } from '../data/questions';
import { estimateToeicScore, getCECRL, getLevelLabel } from '../utils/gameUtils';
import AnimatedCounter from '../components/AnimatedCounter';

const STEPS = { PSEUDO: 'pseudo', TEST: 'test', RESULT: 'result' };

export default function OnboardingScreen({ onComplete }) {
  const [step, setStep] = useState(STEPS.PSEUDO);
  const [pseudo, setPseudo] = useState('');
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [gaugeTarget, setGaugeTarget] = useState(0);
  const [gaugeValue, setGaugeValue] = useState(0);
  const [questionAnim, setQuestionAnim] = useState('');
  const gaugeRef = useRef(null);

  const currentQ = positioningQuestions[qIndex];

  const handlePseudo = (e) => {
    e.preventDefault();
    if (pseudo.trim().length < 2) return;
    setStep(STEPS.TEST);
  };

  const handleAnswer = (optionId) => {
    if (selected) return;
    setSelected(optionId);
    setShowExplanation(true);
    if (optionId === currentQ.answer) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    setShowExplanation(false);
    setSelected(null);
    setQuestionAnim('animate-slide-out-left');
    setTimeout(() => {
      if (qIndex + 1 >= positioningQuestions.length) {
        const finalScore = score + (selected === currentQ.answer ? 1 : 0);
        const estScore = estimateToeicScore(finalScore / positioningQuestions.length, positioningQuestions.length);
        setGaugeTarget(estScore);
        setStep(STEPS.RESULT);
      } else {
        setQIndex(i => i + 1);
        setQuestionAnim('animate-slide-in-right');
        setTimeout(() => setQuestionAnim(''), 400);
      }
    }, 350);
  };

  useEffect(() => {
    if (step !== STEPS.RESULT) return;
    let current = 0;
    const step_ = gaugeTarget / 80;
    const interval = setInterval(() => {
      current = Math.min(current + step_, gaugeTarget);
      setGaugeValue(Math.round(current));
      if (current >= gaugeTarget) {
        clearInterval(interval);
        confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 }, colors: ['#14B8A6', '#F97316', '#FBBF24'] });
      }
    }, 16);
    return () => clearInterval(interval);
  }, [step, gaugeTarget]);

  if (step === STEPS.PSEUDO) return <PseudoScreen pseudo={pseudo} setPseudo={setPseudo} onSubmit={handlePseudo} />;

  if (step === STEPS.TEST) return (
    <div className="min-h-screen flex flex-col" style={{ background: '#0F1B2D' }}>
      {/* Header */}
      <div className="px-5 pt-safe pt-6 pb-4">
        <div className="flex justify-between items-center mb-4">
          <span className="text-slate-400 text-sm">Test de positionnement</span>
          <span className="text-teal-400 font-bold">{qIndex + 1} / {positioningQuestions.length}</span>
        </div>
        <div className="w-full h-2 rounded-full" style={{ background: 'rgba(255,255,255,0.08)' }}>
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${((qIndex) / positioningQuestions.length) * 100}%`, background: 'linear-gradient(90deg,#14B8A6,#0EA5E9)' }}
          />
        </div>
      </div>

      {/* Question */}
      <div className={`flex-1 px-5 ${questionAnim}`}>
        <div className="glass-card rounded-2xl p-5 mb-4">
          <div className="text-xs text-orange-400 font-semibold mb-2 uppercase tracking-wider">
            {currentQ.type === 'incomplete_sentence' ? 'Complétez la phrase' : 'Compréhension'}
          </div>
          <p className="text-white text-base leading-relaxed font-medium">{currentQ.question}</p>
        </div>

        <div className="space-y-3">
          {currentQ.options.map(opt => {
            let cls = 'option-btn';
            if (selected) {
              if (opt.id === currentQ.answer) cls += ' correct';
              else if (opt.id === selected && selected !== currentQ.answer) cls += ' wrong';
            } else if (opt.id === selected) cls += ' selected';

            return (
              <button
                key={opt.id}
                onClick={() => handleAnswer(opt.id)}
                disabled={!!selected}
                className={`${cls} w-full p-4 rounded-xl text-left flex gap-3 items-center`}
              >
                <span className="w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm shrink-0"
                  style={{ background: 'rgba(255,255,255,0.1)', color: '#94A3B8' }}>
                  {opt.id}
                </span>
                <span className="text-white text-sm">{opt.text}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Explanation panel */}
      {showExplanation && (
        <div className="animate-slide-up px-5 pb-6">
          <div className="rounded-2xl p-4 mb-4" style={{
            background: selected === currentQ.answer ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.12)',
            border: `1px solid ${selected === currentQ.answer ? '#10B981' : '#EF4444'}`,
          }}>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">{selected === currentQ.answer ? '✅' : '❌'}</span>
              <span className="font-bold text-sm" style={{ color: selected === currentQ.answer ? '#10B981' : '#EF4444' }}>
                {selected === currentQ.answer ? 'Bonne réponse !' : `Réponse : ${currentQ.answer}`}
              </span>
            </div>
            <p className="text-slate-300 text-xs leading-relaxed">{currentQ.explanation}</p>
          </div>
          <button onClick={handleNext} className="w-full py-4 rounded-2xl font-bold text-white"
            style={{ background: 'linear-gradient(135deg,#14B8A6,#0EA5E9)' }}>
            {qIndex + 1 >= positioningQuestions.length ? 'Voir mes résultats' : 'Continuer →'}
          </button>
        </div>
      )}
    </div>
  );

  if (step === STEPS.RESULT) {
    const finalCorrect = score;
    const total = positioningQuestions.length;
    const accuracy = finalCorrect / total;
    const cecrl = getCECRL(gaugeTarget);
    const levelLabel = getLevelLabel(gaugeTarget);
    const gaugePct = Math.min(100, ((gaugeValue - 405) / (990 - 405)) * 100);

    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-5 pb-10" style={{ background: '#0F1B2D' }}>
        <div className="text-4xl mb-2">🎓</div>
        <h1 className="text-2xl font-black text-white mb-1">Bonjour, {pseudo} !</h1>
        <p className="text-slate-400 text-sm mb-8">Voici votre score estimé au TOEIC</p>

        {/* Score gauge */}
        <div className="w-full glass-card rounded-3xl p-6 mb-6">
          <div className="flex justify-between text-xs text-slate-500 mb-2">
            <span>405</span><span>990</span>
          </div>
          <div className="w-full h-5 rounded-full overflow-hidden mb-3" style={{ background: 'rgba(255,255,255,0.08)' }}>
            <div className="h-full rounded-full transition-none"
              style={{ width: `${gaugePct}%`, background: 'linear-gradient(90deg,#EF4444,#F97316,#FBBF24,#14B8A6)', transition: 'width 0.05s linear' }} />
          </div>
          <div className="text-center">
            <AnimatedCounter value={gaugeValue} duration={2000} className="text-6xl font-black gradient-text" />
            <span className="text-slate-400 text-lg"> / 990</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 w-full mb-6">
          <div className="glass-card rounded-2xl p-3 text-center">
            <div className="text-2xl mb-1">📚</div>
            <div className="text-white font-bold text-lg">{levelLabel}</div>
            <div className="text-slate-500 text-xs">Niveau</div>
          </div>
          <div className="glass-card rounded-2xl p-3 text-center">
            <div className="text-2xl mb-1">🎯</div>
            <div className="text-white font-bold text-lg">{finalCorrect}/{total}</div>
            <div className="text-slate-500 text-xs">Bonnes rép.</div>
          </div>
          <div className="glass-card rounded-2xl p-3 text-center">
            <div className="text-2xl mb-1">🏅</div>
            <div className="text-white font-bold text-lg">{cecrl}</div>
            <div className="text-slate-500 text-xs">CECRL</div>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-4 w-full mb-6">
          <div className="flex items-center gap-2 mb-2">
            <span>🏆</span>
            <span className="text-teal-400 font-bold text-sm">Badge débloqué : Première étape !</span>
          </div>
          <p className="text-slate-400 text-xs">Vous avez complété le test de positionnement. L'aventure commence maintenant !</p>
        </div>

        <button
          onClick={() => onComplete(pseudo, finalCorrect, total)}
          className="w-full py-4 rounded-2xl font-black text-white text-lg animate-pulse-glow"
          style={{ background: 'linear-gradient(135deg,#14B8A6,#0EA5E9)' }}
        >
          Commencer l'aventure 🚀
        </button>
      </div>
    );
  }

  return null;
}

function PseudoScreen({ pseudo, setPseudo, onSubmit }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6" style={{ background: '#0F1B2D' }}>
      <div className="text-6xl mb-6 animate-bounce-in">🎮</div>
      <h1 className="text-3xl font-black text-white mb-2 text-center">
        <span className="gradient-text">TOEIC</span> Training
      </h1>
      <p className="text-slate-400 text-center mb-2 text-sm">Préparez-vous au TOEIC comme on joue à un jeu vidéo.</p>
      <p className="text-slate-500 text-center mb-10 text-xs">Design sombre · Gamification · 100% en français</p>

      <div className="w-full glass-card rounded-3xl p-6 mb-6">
        <div className="text-center mb-4">
          <span className="text-4xl">👤</span>
          <h2 className="text-white font-bold text-lg mt-2">Choisissez votre pseudo</h2>
          <p className="text-slate-400 text-xs mt-1">Pas de compte, pas de mot de passe.</p>
        </div>
        <form onSubmit={onSubmit}>
          <input
            value={pseudo}
            onChange={e => setPseudo(e.target.value)}
            placeholder="Votre pseudo (ex: Hugo)"
            maxLength={20}
            autoFocus
            className="w-full px-4 py-4 rounded-xl text-white font-semibold text-base outline-none mb-4"
            style={{ background: 'rgba(255,255,255,0.07)', border: '2px solid rgba(20,184,166,0.3)', caretColor: '#14B8A6' }}
          />
          <button
            type="submit"
            disabled={pseudo.trim().length < 2}
            className="w-full py-4 rounded-xl font-black text-white text-base transition-all"
            style={{
              background: pseudo.trim().length >= 2
                ? 'linear-gradient(135deg,#14B8A6,#0EA5E9)'
                : 'rgba(255,255,255,0.1)',
              opacity: pseudo.trim().length >= 2 ? 1 : 0.5,
            }}
          >
            Continuer →
          </button>
        </form>
      </div>

      <div className="flex gap-4 text-center">
        {['10 min', 'Sans compte', 'Gratuit'].map(tag => (
          <div key={tag} className="flex flex-col items-center gap-1">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg glass-card">
              {tag === '10 min' ? '⚡' : tag === 'Sans compte' ? '🔓' : '💚'}
            </div>
            <span className="text-slate-500 text-xs">{tag}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
