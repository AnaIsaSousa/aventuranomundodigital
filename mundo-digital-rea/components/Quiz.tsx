
import React, { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, RefreshCw } from 'lucide-react';
import { QuizQuestion } from '../types';
import { soundService } from '../services/sound';

const questions: QuizQuestion[] = [
  {
    question: "O que deves fazer se encontrares algo estranho na internet?",
    options: ["Ignorar e continuar a jogar", "Chamar um adulto (pai, mãe ou professor)", "Partilhar com os amigos"],
    correctIndex: 1,
    feedback: "Isso mesmo! A segurança vem primeiro. Pede sempre ajuda a um adulto de confiança. 🌟"
  },
  {
    question: "Podemos aprender coisas novas usando um tablet ou computador?",
    options: ["Não, servem apenas para jogos", "Sim, podemos ler, ver vídeos e pesquisar", "Só se estivermos na escola"],
    correctIndex: 1,
    feedback: "Exatamente! O mundo digital é uma biblioteca gigante cheia de coisas para descobrir! 📚"
  },
  {
    question: "Como deves falar com os outros online?",
    options: ["Com falta de educação", "Não devo falar com ninguém", "Com respeito e gentileza, como na vida real"],
    correctIndex: 2,
    feedback: "Bravo! Ser gentil é importante em todo o lado, inclusive no ecrã! 🤝"
  }
];

const Quiz: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    if (showResult) {
      soundService.playSuccess();
    }
  }, [showResult]);

  const handleOptionClick = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    const correct = idx === questions[currentStep].correctIndex;
    setIsCorrect(correct);
    
    if (correct) {
      setScore(score + 1);
      soundService.playSuccess();
    } else {
      soundService.playError();
    }
  };

  const nextStep = () => {
    soundService.playClick();
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
      setSelected(null);
      setIsCorrect(null);
    } else {
      setShowResult(true);
    }
  };

  const restart = () => {
    soundService.playClick();
    setCurrentStep(0);
    setSelected(null);
    setIsCorrect(null);
    setScore(0);
    setShowResult(false);
  };

  if (showResult) {
    return (
      <div className="bg-white p-8 rounded-3xl shadow-xl text-center border-4 border-yellow-400 animate-in zoom-in duration-300">
        <h3 className="text-3xl font-bold text-blue-600 mb-4">Quiz Terminado! 🎉</h3>
        <p className="text-xl mb-6">Acertaste {score} de {questions.length} perguntas!</p>
        <div className="text-6xl mb-8">
          {score === questions.length ? '🏆 Super Herói Digital!' : '⭐ Muito bem! Continua a aprender!'}
        </div>
        <button
          onClick={restart}
          className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition-all flex items-center gap-2 mx-auto active:scale-95 shadow-lg shadow-blue-200"
        >
          <RefreshCw size={20} /> Tentar de novo
        </button>
      </div>
    );
  }

  const q = questions[currentStep];

  return (
    <div className="bg-white p-8 rounded-3xl shadow-xl border-4 border-blue-200">
      <div className="flex justify-between items-center mb-6">
        <span className="text-blue-500 font-bold uppercase tracking-wider text-sm">Pergunta {currentStep + 1} de {questions.length}</span>
        <div className="h-2 w-32 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-blue-500 transition-all duration-300" style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}></div>
        </div>
      </div>
      
      <h3 className="text-2xl font-bold mb-8 text-gray-800">{q.question}</h3>
      
      <div className="space-y-4 mb-8">
        {q.options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => handleOptionClick(idx)}
            className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-200 flex items-center justify-between ${
              selected === idx
                ? idx === q.correctIndex
                  ? 'bg-green-100 border-green-500'
                  : 'bg-red-100 border-red-500'
                : selected !== null && idx === q.correctIndex
                  ? 'bg-green-50 border-green-200'
                  : 'bg-white border-gray-100 hover:border-blue-300'
            }`}
          >
            <span className="font-medium text-lg">{opt}</span>
            {selected === idx && (
              idx === q.correctIndex ? <CheckCircle2 className="text-green-600" /> : <XCircle className="text-red-600" />
            )}
          </button>
        ))}
      </div>

      {selected !== null && (
        <div className="animate-in fade-in slide-in-from-bottom-2">
          <div className={`p-4 rounded-2xl mb-6 ${isCorrect ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
            <p className="font-bold mb-1">{isCorrect ? 'Fantástico!' : 'Não foi desta...'}</p>
            <p className="text-sm">{q.feedback}</p>
          </div>
          <button
            onClick={nextStep}
            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 active:scale-95"
          >
            {currentStep === questions.length - 1 ? 'Ver Resultado' : 'Próxima Pergunta'}
          </button>
        </div>
      )}
    </div>
  );
};

export default Quiz;
