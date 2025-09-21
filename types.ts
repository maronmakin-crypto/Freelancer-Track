export enum CourseStatus {
  NotStarted = 'Not started',
  InProgress = 'In progress',
  Completed = 'Completed',
}

export enum QuizStatus {
  NotTaken = 'Not taken',
  Completed = 'Completed',
}

export enum UserRole {
  Trainee = 'trainee',
  Host = 'host',
}

// Master data structures
export interface Slide {
  id: number;
  title: string;
  content: string;
}

export interface Course {
  id: number;
  title: string;
  description: string;
  slides: Slide[];
}

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswerIndex: number;
}

export interface Quiz {
  id: number;
  title: string;
  timeLimit: string;
  questions: Question[];
}

export interface Session {
  id: number;
  title: string;
  dateTime: string;
  trainer: string;
  duration: string;
  isLive: boolean;
}

// Trainee-specific progress data
export interface TraineeCourseProgress {
  courseId: number;
  progress: number; // Percentage
  status: CourseStatus;
  currentSlideIndex: number; // Track where the user left off
}

export interface TraineeQuizAttempt {
  quizId: number;
  score?: number;
  status: QuizStatus;
}

// User roles and types
interface BaseUser {
  id: number;
  fullName: string;
  trainingNumber: string;
}

export interface Trainee extends BaseUser {
  role: UserRole.Trainee;
  courseProgress: TraineeCourseProgress[];
  quizAttempts: TraineeQuizAttempt[];
  sessionIds: number[];
}

export interface Host extends BaseUser {
  role: UserRole.Host;
}

export type User = Trainee | Host;

// Main application data structure
export interface AppData {
  courses: Course[];
  quizzes: Quiz[];
  sessions: Session[];
  trainees: Trainee[];
}

// Combined types for display purposes
// FIX: Removed Omit from DisplayCourse and DisplayQuiz to correctly represent the combined data shape and fix type errors.
export type DisplayCourse = Course & TraineeCourseProgress;
export type DisplayQuiz = Quiz & TraineeQuizAttempt;