import React from 'react';
import { type Trainee, CourseStatus, QuizStatus, DisplayCourse, DisplayQuiz } from '../types';

interface SummaryFooterProps {
  user: Trainee;
  courses: DisplayCourse[];
  quizzes: DisplayQuiz[];
}

const SummaryFooter: React.FC<SummaryFooterProps> = ({ user, courses, quizzes }) => {
  const totalCourses = courses.length;
  const completedCourses = courses.filter(c => c.status === CourseStatus.Completed).length;
  
  const completedQuizzes = quizzes.filter(q => q.status === QuizStatus.Completed && q.score !== undefined);
  const averageQuizScore = completedQuizzes.length > 0
    ? Math.round(completedQuizzes.reduce((acc, q) => acc + (q.score ?? 0), 0) / completedQuizzes.length)
    : 0;

  const summaryItems = [
    { label: 'Total Courses', value: totalCourses },
    { label: 'Completed', value: completedCourses },
    { label: 'Average Score', value: `${averageQuizScore}%` },
  ];
  
  return (
    <footer className="bg-white border-t border-slate-200 sticky bottom-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-3 divide-x divide-slate-200 text-center">
          {summaryItems.map(item => (
            <div key={item.label} className="py-4">
              <p className="text-2xl font-bold text-indigo-600">{item.value}</p>
              <p className="text-sm font-medium text-slate-500">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default SummaryFooter;
