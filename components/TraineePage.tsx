import React, { useState, useMemo } from 'react';
// FIX: Corrected import syntax for types to be consistent with other components and added QuizStatus enum import.
import { type Trainee, type AppData, type DisplayCourse, type DisplayQuiz, type Session, QuizStatus } from '../types';
import Header from './Header';
import MobileMenu from './MobileMenu';
import CourseCard from './CourseCard';
import QuizCard from './QuizCard';
import SessionCard from './SessionCard';
import SummaryFooter from './SummaryFooter';
import CourseViewer from './CourseViewer';
import QuizTaker from './QuizTaker';
import { SearchIcon } from './icons';

interface TraineePageProps {
  user: Trainee;
  appData: AppData;
  onLogout: () => void;
  onUpdateCourseProgress: (traineeId: number, courseId: number, newSlideIndex: number) => void;
  onUpdateQuizAttempt: (traineeId: number, quizId: number, score: number) => void;
}

const TraineePage: React.FC<TraineePageProps> = ({ user, appData, onLogout, onUpdateCourseProgress, onUpdateQuizAttempt }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewingCourse, setViewingCourse] = useState<DisplayCourse | null>(null);
  const [takingQuiz, setTakingQuiz] = useState<DisplayQuiz | null>(null);

  const displayCourses: DisplayCourse[] = useMemo(() => 
    user.courseProgress.map(progress => {
      const courseDetails = appData.courses.find(c => c.id === progress.courseId);
      // Ensure we have course details before creating the display object
      if (!courseDetails) return null;
      return { ...courseDetails, ...progress };
    }).filter((c): c is DisplayCourse => c !== null),
    [user.courseProgress, appData.courses]
  );

  const displayQuizzes: DisplayQuiz[] = useMemo(() => {
    const attemptedQuizIds = new Set(user.quizAttempts.map(a => a.quizId));
    // Combine attempted quizzes with their details
    const attemptedQuizzes = user.quizAttempts.map(attempt => {
      const quizDetails = appData.quizzes.find(q => q.id === attempt.quizId);
      if (!quizDetails) return null;
      return { ...quizDetails, ...attempt };
    }).filter((q): q is DisplayQuiz => q !== null);

    // Find quizzes that have not been attempted at all
    const notAttemptedQuizzes = appData.quizzes
      .filter(q => !attemptedQuizIds.has(q.id))
      .map(q => ({
        ...q,
        quizId: q.id,
        // FIX: Used QuizStatus enum member for type safety and to resolve assignment errors.
        status: QuizStatus.NotTaken,
        score: undefined
      }));

    return [...attemptedQuizzes, ...notAttemptedQuizzes];
  }, [user.quizAttempts, appData.quizzes]);
  
  const userSessions: Session[] = useMemo(() => 
    appData.sessions.filter(session => user.sessionIds.includes(session.id)),
    [user.sessionIds, appData.sessions]
  );

  const handleProgressUpdate = (courseId: number, newSlideIndex: number) => {
    onUpdateCourseProgress(user.id, courseId, newSlideIndex);
  };

  const handleQuizSubmit = (quizId: number, score: number) => {
    onUpdateQuizAttempt(user.id, quizId, score);
    setTakingQuiz(null);
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Header
        userName={user.fullName}
        onMenuToggle={() => setIsMenuOpen(!isMenuOpen)}
      />
      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onLogout={onLogout}
      />
      <main className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Welcome back, {user.fullName.split(' ')[0]}!</h1>
          <p className="mt-1 text-slate-500">Here's your learning progress at a glance.</p>
          
          <div className="mt-6 relative">
            <input
              type="search"
              placeholder="Search courses and quizzes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-slate-700 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              aria-label="Search courses and quizzes"
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <SearchIcon className="h-5 w-5 text-slate-400" />
            </div>
          </div>
          
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <CourseCard 
              courses={displayCourses} 
              searchTerm={searchTerm} 
              onViewCourse={setViewingCourse}
            />
            <QuizCard 
              quizzes={displayQuizzes} 
              searchTerm={searchTerm}
              onTakeQuiz={setTakingQuiz}
            />
            <SessionCard sessions={userSessions} />
          </div>
        </div>
      </main>
      <SummaryFooter user={user} courses={displayCourses} quizzes={displayQuizzes} />
      {viewingCourse && (
        <CourseViewer 
          course={viewingCourse}
          onClose={() => setViewingCourse(null)}
          onProgressUpdate={handleProgressUpdate}
        />
      )}
      {takingQuiz && (
        <QuizTaker
          quiz={takingQuiz}
          onClose={() => setTakingQuiz(null)}
          onSubmit={handleQuizSubmit}
        />
      )}
    </div>
  );
};

export default TraineePage;