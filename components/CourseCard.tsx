import React from 'react';
import { type DisplayCourse, CourseStatus } from '../types';
import ProgressBar from './ProgressBar';
import StatusTag from './StatusTag';
import { BookOpenIcon } from './icons';

interface CourseCardProps {
  courses: DisplayCourse[];
  searchTerm: string;
  onViewCourse: (course: DisplayCourse) => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ courses, searchTerm, onViewCourse }) => {
  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.description.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const getActionText = (status: CourseStatus) => {
    switch (status) {
      case CourseStatus.NotStarted: return "Start Course";
      case CourseStatus.InProgress: return "Continue";
      case CourseStatus.Completed: return "Review";
      default: return "View";
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col">
      <div className="p-6 border-b flex items-center space-x-3">
        <div className="bg-indigo-100 p-2 rounded-lg">
           <BookOpenIcon className="h-6 w-6 text-indigo-600"/>
        </div>
        <h2 className="text-xl font-bold text-slate-800">Courses</h2>
      </div>
      <div className="p-6 space-y-5 flex-grow overflow-y-auto max-h-[500px]">
        {filteredCourses.length > 0 ? (
          filteredCourses.map(course => (
            <div key={course.id} className="flex flex-col space-y-3">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold text-slate-800">{course.title}</h3>
                <StatusTag status={course.status} />
              </div>
              <p className="text-sm text-slate-500">{course.description}</p>
              <ProgressBar percentage={course.progress} />
              <button 
                onClick={() => onViewCourse(course)}
                className="self-start px-4 py-1.5 text-sm font-semibold text-indigo-700 bg-indigo-100 rounded-full hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors" 
                aria-label={`${getActionText(course.status)}: ${course.title}`}
              >
                {getActionText(course.status)}
              </button>
            </div>
          ))
        ) : (
          <p className="text-slate-500 text-center py-8">No courses match your search.</p>
        )}
      </div>
    </div>
  );
};

export default CourseCard;