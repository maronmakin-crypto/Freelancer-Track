
import React from 'react';
import { CourseStatus, QuizStatus } from '../types';

interface StatusTagProps {
  status: CourseStatus | QuizStatus;
}

const StatusTag: React.FC<StatusTagProps> = ({ status }) => {
  const getStatusStyles = () => {
    switch (status) {
      case CourseStatus.InProgress:
        return 'bg-amber-100 text-amber-800';
      case CourseStatus.Completed:
      case QuizStatus.Completed:
        return 'bg-emerald-100 text-emerald-800';
      case CourseStatus.NotStarted:
      case QuizStatus.NotTaken:
        return 'bg-slate-100 text-slate-600';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <span
      className={`px-2 py-1 text-xs font-medium rounded-full whitespace-nowrap ${getStatusStyles()}`}
      aria-label={`Status: ${status}`}
    >
      {status}
    </span>
  );
};

export default StatusTag;
