
import React from 'react';
import { Question } from '../types';
import Icon from './Icon';

interface QuestionCardProps {
  question: Question;
  onAnswer: (answer: string) => void;
  selectedAnswer: string | null;
  isAnswered: boolean;
}

const renderSentence = (sentence: string) => {
  const parts = sentence.split('**');
  return (
    <p className="text-2xl md:text-3xl text-center text-slate-700 leading-snug">
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <span key={index} className="text-indigo-600 font-extrabold underline decoration-wavy decoration-2 underline-offset-4">
            {part}
          </span>
        ) : (
          <span key={index}>{part}</span>
        )
      )}
    </p>
  );
};


const QuestionCard: React.FC<QuestionCardProps> = ({ question, onAnswer, selectedAnswer, isAnswered }) => {

  const getButtonClass = (option: string) => {
    if (!isAnswered) {
      return 'bg-white hover:bg-indigo-100 text-slate-700';
    }
    
    const isCorrect = option === question.correctAnswer;
    const isSelected = option === selectedAnswer;

    if (isCorrect) {
      return 'bg-green-500 text-white border-green-600';
    }
    if (isSelected && !isCorrect) {
      return 'bg-red-500 text-white border-red-600';
    }
    return 'bg-slate-200 text-slate-500 cursor-not-allowed border-slate-300';
  };

  const renderIcon = (option: string) => {
    if (!isAnswered) return null;

    const isCorrect = option === question.correctAnswer;
    const isSelected = option === selectedAnswer;

    if (isCorrect) {
        return <Icon type="check" className="w-6 h-6" />;
    }
    if (isSelected && !isCorrect) {
        return <Icon type="x" className="w-6 h-6" />;
    }
    return <div className="w-6 h-6"></div>; // Placeholder for alignment
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm p-6 md:p-8 rounded-2xl shadow-2xl w-full transform transition-all duration-500">
      <div className="mb-8 h-24 flex items-center justify-center">
        {renderSentence(question.sentence)}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {question.options.map((option) => (
          <button
            key={option}
            onClick={() => onAnswer(option)}
            disabled={isAnswered}
            className={`w-full p-4 rounded-xl border-b-4 text-lg font-bold transition-all duration-300 transform flex items-center justify-between
              ${getButtonClass(option)}
              ${!isAnswered ? 'active:translate-y-1 active:border-b-2' : ''}
            `}
          >
            <span>{option}</span>
            {renderIcon(option)}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;
