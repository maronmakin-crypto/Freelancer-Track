import React, { useState } from 'react';
import { DisplayQuiz, Question } from '../types';
import Modal from './Modal';

interface QuizTakerProps {
    quiz: DisplayQuiz;
    onClose: () => void;
    onSubmit: (quizId: number, score: number) => void;
}

const QuizTaker: React.FC<QuizTakerProps> = ({ quiz, onClose, onSubmit }) => {
    const [answers, setAnswers] = useState<{[questionId: number]: number}>({});
    const [showResults, setShowResults] = useState(false);
    const [finalScore, setFinalScore] = useState(0);

    const handleAnswerChange = (questionId: number, optionIndex: number) => {
        setAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
    };

    const handleSubmit = () => {
        let correctCount = 0;
        quiz.questions.forEach(q => {
            if (answers[q.id] === q.correctAnswerIndex) {
                correctCount++;
            }
        });
        const score = Math.round((correctCount / quiz.questions.length) * 100);
        setFinalScore(score);
        setShowResults(true);
        onSubmit(quiz.id, score);
    };

    if (showResults) {
        return (
             <Modal isOpen={true} onClose={onClose} title="Quiz Results">
                <div className="text-center space-y-4">
                    <h3 className="text-xl font-bold text-slate-800">You scored:</h3>
                    <p className="text-5xl font-bold text-indigo-600">{finalScore}%</p>
                    <p className="text-slate-600">Your results have been saved to your dashboard.</p>
                     <div className="pt-4">
                        <button onClick={onClose} className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                           Close
                        </button>
                    </div>
                </div>
            </Modal>
        )
    }

    return (
        <Modal isOpen={true} onClose={onClose} title={quiz.title}>
            <div className="space-y-6">
                <p className="text-sm text-center text-slate-500">Select the correct answer for each question below.</p>
                <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2">
                    {quiz.questions.map((q: Question, index) => (
                        <div key={q.id}>
                            <p className="font-semibold text-slate-800 mb-2">
                               {index + 1}. {q.text}
                            </p>
                            <div className="space-y-2">
                                {q.options.map((option, oIndex) => (
                                    <label key={oIndex} className="flex items-center p-3 bg-slate-50 rounded-lg cursor-pointer hover:bg-slate-100 border-2 border-transparent has-[:checked]:border-indigo-500 has-[:checked]:bg-indigo-50 transition-all">
                                        <input 
                                            type="radio"
                                            name={`question-${q.id}`}
                                            checked={answers[q.id] === oIndex}
                                            onChange={() => handleAnswerChange(q.id, oIndex)}
                                            className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-slate-300"
                                        />
                                        <span className="ml-3 text-slate-700">{option}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
                 <div className="flex justify-end pt-4">
                    <button 
                        onClick={handleSubmit} 
                        disabled={Object.keys(answers).length !== quiz.questions.length}
                        className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                       Submit Quiz
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default QuizTaker;
