
import React from 'react';

interface FinalScoreProps {
  score: number;
  totalQuestions: number;
  onPlayAgain: () => void;
}

const FinalScore: React.FC<FinalScoreProps> = ({ score, totalQuestions, onPlayAgain }) => {
  const percentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;
  
  let message = '';
  let emoji = '';

  if (percentage >= 80) {
    message = 'Mükemmel! Konuya tamamen hakimsin!';
    emoji = '🏆';
  } else if (percentage >= 50) {
    message = 'Çok iyi! Biraz daha tekrarla harika olacak.';
    emoji = '👍';
  } else {
    message = 'İyi deneme! Konuyu tekrar gözden geçirmeye ne dersin?';
    emoji = '📚';
  }

  return (
    <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-2xl w-full text-center transform transition-all duration-500 animate-fade-in">
      <div className="text-6xl mb-4">{emoji}</div>
      <h2 className="text-3xl font-extrabold text-slate-800 mb-2">Oyun Bitti!</h2>
      <p className="text-slate-600 text-lg mb-6">{message}</p>
      <div className="bg-indigo-100 rounded-xl p-4 mb-8">
        <p className="text-xl font-bold text-slate-700">Skorun</p>
        <p className="text-5xl font-extrabold text-indigo-600 my-2">
          {score} / {totalQuestions}
        </p>
        <p className="text-lg font-semibold text-slate-600">({percentage}%)</p>
      </div>
      <button
        onClick={onPlayAgain}
        className="w-full bg-yellow-400 hover:bg-yellow-500 text-slate-800 font-bold py-4 px-6 rounded-xl text-xl transition-transform duration-200 transform hover:scale-105 active:scale-100"
      >
        Tekrar Oyna
      </button>
    </div>
  );
};

export default FinalScore;
