import { type AppData, CourseStatus, QuizStatus, UserRole } from '../types';

export const appSeedData: AppData = {
  courses: [
    {
      id: 1,
      title: 'Advanced React Patterns',
      description: 'Deep dive into hooks, context, and performance optimization.',
      slides: [
        { id: 1, title: 'Introduction to Hooks', content: 'Hooks are functions that let you “hook into” React state and lifecycle features from function components.' },
        { id: 2, title: 'The State Hook: useState', content: 'useState is a Hook that lets you add React state to function components. You pass the initial state to this function and it returns a variable with the current state value and another function to update this value.' },
        { id: 3, title: 'The Effect Hook: useEffect', content: 'The Effect Hook, useEffect, adds the ability to perform side effects from a function component. It serves the same purpose as componentDidMount, componentDidUpdate, and componentWillUnmount in React classes, but unified into a single API.' },
        { id: 4, title: 'Rules of Hooks', content: 'Only call Hooks at the top level. Don’t call Hooks inside loops, conditions, or nested functions. Only call Hooks from React function components.' },
        { id: 5, title: 'Custom Hooks', content: 'A custom Hook is a JavaScript function whose name starts with ”use” and that may call other Hooks. It is a way to reuse stateful logic between different components.' },
      ],
    },
    {
      id: 2,
      title: 'UI/UX Design Fundamentals',
      description: 'Learn the principles of user-centered design and prototyping.',
      slides: [
        { id: 1, title: 'What is UX Design?', content: 'User experience (UX) design is the process design teams use to create products that provide meaningful and relevant experiences to users.' },
        { id: 2, title: 'The 5 Elements of UX', content: 'Strategy, Scope, Structure, Skeleton, and Surface. These layers build upon each other to create the full user experience.' },
        { id: 3, title: 'User Research', content: 'Understanding user behaviors, needs, and motivations through observation techniques, task analysis, and other feedback methodologies.' },
      ],
    },
    {
      id: 3,
      title: 'State Management with Zustand',
      description: 'A practical guide to lightweight state management in React.',
      slides: [
        { id: 1, title: 'What is Zustand?', content: 'Zustand is a small, fast and scalable bearbones state-management solution using simplified flux principles. It has a comfy api based on hooks and isn\'t boilerplatey or opinionated.' },
        { id: 2, title: 'Creating a Store', content: 'Your store is a hook! You can put anything in it: primitives, objects, functions. The `set` function merges state.' },
        { id: 3, title: 'Async actions', content: 'Just call `set` whenever you\'re ready. It doesn\'t matter if your actions are async or not.' },
      ]
    },
    {
      id: 4,
      title: 'Tailwind CSS for Production',
      description: 'Master utility-first CSS for building modern web interfaces.',
      slides: [
        { id: 1, title: 'What is Utility-First?', content: 'Utility-first CSS is a methodology where you build complex components from a constrained set of low-level utility classes.' },
        { id: 2, title: 'Core Concepts', content: 'Learn about responsive design, states like hover and focus, and dark mode using utility classes.' },
        { id: 3, title: 'Just-in-Time Mode', content: 'The JIT compiler generates your CSS on-demand as you author your templates instead of generating everything in advance.' },
        { id: 4, title: 'Configuration', content: 'Customize your design system by editing the `tailwind.config.js` file to change colors, spacing, fonts, and more.' },
      ],
    },
  ],
  quizzes: [
    {
      id: 1,
      title: 'React Hooks Assessment',
      timeLimit: '30 minutes',
      questions: [
        { id: 1, text: 'Which Hook is used to add state to a functional component?', options: ['useEffect', 'useState', 'useContext', 'useReducer'], correctAnswerIndex: 1 },
        { id: 2, text: 'What is the correct way to call a Hook?', options: ['Inside a loop', 'Inside a condition', 'At the top level of a function component', 'Inside a class component'], correctAnswerIndex: 2 },
        { id: 3, text: '`useEffect` is a replacement for which lifecycle methods?', options: ['componentDidMount only', 'componentDidUpdate only', 'componentWillUnmount only', 'All of the above'], correctAnswerIndex: 3 },
      ],
    },
    {
      id: 2,
      title: 'Design Principles Quiz',
      timeLimit: '20 minutes',
      questions: [
        { id: 1, text: 'Which of these is NOT a core design principle?', options: ['Contrast', 'Repetition', 'Complexity', 'Alignment'], correctAnswerIndex: 2 },
        { id: 2, text: 'What does the "Skeleton" layer in the 5 elements of UX refer to?', options: ['Visual Design', 'Interface Design & Navigation Design', 'Functional Specifications', 'User Needs'], correctAnswerIndex: 1 },
      ],
    },
    {
      id: 3,
      title: 'CSS Specificity Challenge',
      timeLimit: '15 minutes',
      questions: [
        { id: 1, text: 'Which selector has the highest specificity?', options: ['!important', 'Inline styles', 'An ID selector', 'A class selector'], correctAnswerIndex: 1 }, // Note: !important is not a selector, but inline styles are highest.
        { id: 2, text: 'What is the specificity of the selector `div#main p.content`?', options: ['1-1-2', '0-1-2-1', '1-2-1', '0-1-1-2'], correctAnswerIndex: 0 },
      ]
    },
  ],
  sessions: [
     {
      id: 1,
      title: 'Live Q&A: React Performance',
      dateTime: new Date(new Date().getTime() + 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days from now
      trainer: 'Jane Smith',
      duration: '60 minutes',
      isLive: false,
    },
    {
      id: 2,
      title: 'Project Review: Zustand',
      dateTime: new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days from now
      trainer: 'John Richards',
      duration: '45 minutes',
      isLive: false,
    },
  ],
  trainees: [
    {
      id: 101,
      fullName: 'Alex Doe',
      trainingNumber: 'FT-12345',
      role: UserRole.Trainee,
      courseProgress: [
        { courseId: 1, progress: 60, status: CourseStatus.InProgress, currentSlideIndex: 2 },
        { courseId: 2, progress: 100, status: CourseStatus.Completed, currentSlideIndex: 2 },
        { courseId: 3, progress: 0, status: CourseStatus.NotStarted, currentSlideIndex: 0 },
        { courseId: 4, progress: 25, status: CourseStatus.InProgress, currentSlideIndex: 0 },
      ],
      quizAttempts: [
        { quizId: 1, score: 88, status: QuizStatus.Completed },
        { quizId: 2, status: QuizStatus.NotTaken },
        { quizId: 3, status: QuizStatus.NotTaken },
      ],
      sessionIds: [1, 2],
    },
    {
        id: 102,
        fullName: 'Sam Jones',
        trainingNumber: 'FT-67890',
        role: UserRole.Trainee,
        courseProgress: [
            { courseId: 2, progress: 33, status: CourseStatus.InProgress, currentSlideIndex: 0 },
            { courseId: 4, progress: 100, status: CourseStatus.Completed, currentSlideIndex: 3 },
        ],
        quizAttempts: [
            { quizId: 2, score: 95, status: QuizStatus.Completed },
            { quizId: 3, status: QuizStatus.NotTaken },
        ],
        sessionIds: [2],
    }
  ],
};