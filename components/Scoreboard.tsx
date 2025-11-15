
import React from 'react';

interface ScoreboardProps {
  currentQuestion: number;
  totalQuestions: number;
  score: number;
}

const Scoreboard: React.FC<ScoreboardProps> = ({ currentQuestion, totalQuestions, score }) => {
  const progressPercentage = totalQuestions > 0 ? (currentQuestion / totalQuestions) * 100 : 0;

  return (
    <div className="mb-4 bg-black/20 p-4 rounded-xl text-white w-full">
      <div className="flex justify-between items-center font-bold text-lg mb-2">
        <span>Soru: <span className="text-yellow-300">{currentQuestion} / {totalQuestions}</span></span>
        <span>Puan: <span className="text-yellow-300">{score}</span></span>
      </div>
      <div className="w-full bg-white/30 rounded-full h-2.5">
        <div 
          className="bg-yellow-400 h-2.5 rounded-full transition-all duration-500 ease-out" 
          style={{ width: `${progressPercentage}%` }}>
        </div>
      </div>
    </div>
  );
};

export default Scoreboard;
