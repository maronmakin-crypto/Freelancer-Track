import React from 'react';
import { type DisplayQuiz, QuizStatus } from '../types';
import StatusTag from './StatusTag';
import { ClipboardCheckIcon } from './icons';

interface QuizCardProps {
  quizzes: DisplayQuiz[];
  searchTerm: string;
  onTakeQuiz: (quiz: DisplayQuiz) => void;
}

const QuizCard: React.FC<QuizCardProps> = ({ quizzes, searchTerm, onTakeQuiz }) => {
  const filteredQuizzes = quizzes.filter(quiz =>
    quiz.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col">
      <div className="p-6 border-b flex items-center space-x-3">
        <div className="bg-emerald-100 p-2 rounded-lg">
            <ClipboardCheckIcon className="h-6 w-6 text-emerald-600"/>
        </div>
        <h2 className="text-xl font-bold text-slate-800">Quizzes</h2>
      </div>
      <div className="p-6 divide-y divide-slate-200 flex-grow overflow-y-auto max-h-[500px]">
        {filteredQuizzes.length > 0 ? (
          filteredQuizzes.map(quiz => (
            <div key={quiz.id} className="py-4 first:pt-0 last:pb-0">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-slate-800">{quiz.title}</h3>
                <StatusTag status={quiz.status} />
              </div>
              <div className="flex items-center justify-between mt-2 text-sm text-slate-500">
                <span>Time Limit: {quiz.timeLimit}</span>
                {quiz.status === QuizStatus.Completed && quiz.score !== undefined ? (
                  <span className="font-bold text-emerald-600">Score: {quiz.score}%</span>
                ) : (
                  <button 
                    onClick={() => onTakeQuiz(quiz)}
                    className="px-4 py-1.5 text-sm font-semibold text-emerald-700 bg-emerald-100 rounded-full hover:bg-emerald-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-colors" 
                    aria-label={`Take quiz: ${quiz.title}`}>
                    Take Quiz
                  </button>
                )}
              </div>
            </div>
          ))
        ) : (
          <p className="text-slate-500 text-center py-8">No quizzes match your search.</p>
        )}
      </div>
    </div>
  );
};

export default QuizCard;