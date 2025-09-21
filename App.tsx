import React, { useState, useEffect, useCallback } from 'react';
import SignInPage from './components/SignInPage';
import TraineePage from './components/TraineePage';
import HostPage from './components/HostPage';
import { type AppData, type User, type Host, UserRole, CourseStatus, QuizStatus, Trainee } from './types';
import { appSeedData } from './data/seed';

const HOST_USER: Host = {
  id: 1,
  fullName: 'Host Admin',
  trainingNumber: 'HOST-001',
  role: UserRole.Host,
};

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [data, setData] = useState<AppData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const storedData = localStorage.getItem('freelance-tracker-data');
      if (storedData) {
        setData(JSON.parse(storedData));
      } else {
        setData(appSeedData);
        localStorage.setItem('freelance-tracker-data', JSON.stringify(appSeedData));
      }

      const storedUser = localStorage.getItem('freelance-tracker-user');
      if (storedUser) {
        setCurrentUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to initialize app state", error);
      setData(appSeedData); // Fallback to seed data
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateAndPersistData = (newAppData: AppData) => {
    setData(newAppData);
    localStorage.setItem('freelance-tracker-data', JSON.stringify(newAppData));
  };


  const handleLogin = useCallback((name: string, trainingNumber: string): boolean => {
    if (name === HOST_USER.fullName && trainingNumber === HOST_USER.trainingNumber) {
      localStorage.setItem('freelance-tracker-user', JSON.stringify(HOST_USER));
      setCurrentUser(HOST_USER);
      return true;
    }

    const trainee = data?.trainees.find(t => t.fullName === name && t.trainingNumber === trainingNumber);
    if (trainee) {
      localStorage.setItem('freelance-tracker-user', JSON.stringify(trainee));
      setCurrentUser(trainee);
      return true;
    }
    
    return false;
  }, [data]);

  const handleLogout = useCallback(() => {
    localStorage.removeItem('freelance-tracker-user');
    setCurrentUser(null);
  }, []);

  const handleUpdateCourseProgress = (traineeId: number, courseId: number, newSlideIndex: number) => {
    if (!data) return;

    const course = data.courses.find(c => c.id === courseId);
    if (!course) return;

    const newProgress = Math.round(((newSlideIndex + 1) / course.slides.length) * 100);

    const updatedTrainees = data.trainees.map(t => {
      if (t.id === traineeId) {
        const updatedProgress = t.courseProgress.map(p => {
          if (p.courseId === courseId) {
            return {
              ...p,
              currentSlideIndex: newSlideIndex,
              progress: newProgress,
              status: newProgress === 100 ? CourseStatus.Completed : CourseStatus.InProgress,
            };
          }
          return p;
        });
        return { ...t, courseProgress: updatedProgress };
      }
      return t;
    });

    updateAndPersistData({ ...data, trainees: updatedTrainees });
  };

  const handleUpdateQuizAttempt = (traineeId: number, quizId: number, score: number) => {
      if (!data) return;

      const updatedTrainees = data.trainees.map(t => {
          if (t.id === traineeId) {
              const updatedAttempts = t.quizAttempts.map(a => {
                  if (a.quizId === quizId) {
                      return { ...a, score, status: QuizStatus.Completed };
                  }
                  return a;
              });
              return { ...t, quizAttempts: updatedAttempts };
          }
          return t;
      });
      updateAndPersistData({ ...data, trainees: updatedTrainees });
  };

  if (isLoading || !data) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50">
        <div className="text-lg font-semibold text-slate-600">Loading...</div>
      </div>
    );
  }

  const renderContent = () => {
    if (!currentUser) {
      return <SignInPage onLogin={handleLogin} />;
    }
    switch (currentUser.role) {
      case UserRole.Trainee:
        return <TraineePage 
                  user={currentUser as Trainee} 
                  appData={data} 
                  onLogout={handleLogout}
                  onUpdateCourseProgress={handleUpdateCourseProgress}
                  onUpdateQuizAttempt={handleUpdateQuizAttempt}
                />;
      case UserRole.Host:
        return <HostPage host={currentUser} appData={data} onDataChange={updateAndPersistData} onLogout={handleLogout} />;
      default:
        return <SignInPage onLogin={handleLogin} />;
    }
  };

  return <>{renderContent()}</>;
};

export default App;