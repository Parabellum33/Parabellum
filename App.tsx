
import React, { useState, useEffect } from 'react';
import { Question } from './types';
import { QUESTIONS } from './constants';
import Scoreboard from './components/Scoreboard';
import QuestionCard from './components/QuestionCard';
import FinalScore from './components/FinalScore';

const App: React.FC = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);

  useEffect(() => {
    setQuestions(shuffleArray([...QUESTIONS]));
  }, []);

  const shuffleArray = <T,>(array: T[]): T[] => {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  };

  const handleAnswer = (answer: string) => {
    if (isAnswered) return;

    setSelectedAnswer(answer);
    setIsAnswered(true);

    if (answer === questions[currentQuestionIndex].correctAnswer) {
      setScore(prevScore => prevScore + 1);
    }

    setTimeout(() => {
      const nextQuestionIndex = currentQuestionIndex + 1;
      if (nextQuestionIndex < questions.length) {
        setCurrentQuestionIndex(nextQuestionIndex);
        setSelectedAnswer(null);
        setIsAnswered(false);
      } else {
        setIsGameOver(true);
      }
    }, 2000);
  };

  const handlePlayAgain = () => {
    setQuestions(shuffleArray([...QUESTIONS]));
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setIsGameOver(false);
  };

  const renderGameContent = () => {
    if (isGameOver) {
      return (
        <FinalScore 
          score={score} 
          totalQuestions={questions.length} 
          onPlayAgain={handlePlayAgain} 
        />
      );
    }
    
    if (questions.length === 0) {
      return (
        <div className="text-white text-2xl font-bold">
          Oyun Yükleniyor...
        </div>
      );
    }

    return (
      <>
        <Scoreboard 
          currentQuestion={currentQuestionIndex + 1} 
          totalQuestions={questions.length} 
          score={score}
        />
        <QuestionCard 
          question={questions[currentQuestionIndex]} 
          onAnswer={handleAnswer} 
          selectedAnswer={selectedAnswer}
          isAnswered={isAnswered}
        />
      </>
    );
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white text-center mb-2 drop-shadow-lg">
          Fiilde Kip Avcısı
        </h1>
        <p className="text-lg text-indigo-100 text-center mb-8 drop-shadow">
          Cümledeki fiilin kipini bul, puanları kap!
        </p>
        {renderGameContent()}
      </div>
    </main>
  );
};

export default App;
