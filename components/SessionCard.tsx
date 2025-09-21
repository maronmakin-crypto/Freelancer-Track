
import React from 'react';
import { type Session } from '../types';
import { VideoCameraIcon } from './icons';

interface SessionCardProps {
  sessions: Session[];
}

const SessionCard: React.FC<SessionCardProps> = ({ sessions }) => {
  
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: 'numeric', minute: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col">
      <div className="p-6 border-b flex items-center space-x-3">
        <div className="bg-sky-100 p-2 rounded-lg">
          <VideoCameraIcon className="h-6 w-6 text-sky-600"/>
        </div>
        <h2 className="text-xl font-bold text-slate-800">Sessions</h2>
      </div>
      <div className="p-6 space-y-5 flex-grow overflow-y-auto max-h-[500px]">
        {sessions.length > 0 ? (
          sessions.map(session => (
            <div key={session.id} className="p-4 bg-slate-50 rounded-lg">
              <h3 className="font-semibold text-slate-800">{session.title}</h3>
              <p className="text-sm text-slate-500 mt-1">{formatDate(session.dateTime)}</p>
              <div className="mt-3 flex justify-between items-center text-sm">
                <div className="text-slate-600">
                  <p>Trainer: <span className="font-medium">{session.trainer}</span></p>
                  <p>Duration: <span className="font-medium">{session.duration}</span></p>
                </div>
                <button className="px-4 py-1.5 text-sm font-semibold text-sky-700 bg-sky-100 rounded-full hover:bg-sky-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-colors" aria-label={`${session.isLive ? 'Join' : 'Set Reminder for'} session: ${session.title}`}>
                  {session.isLive ? "Join Live" : "Set Reminder"}
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-slate-500 text-center py-8">No upcoming sessions.</p>
        )}
      </div>
    </div>
  );
};

export default SessionCard;
