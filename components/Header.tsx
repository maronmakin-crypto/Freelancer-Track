
import React from 'react';
import { HamburgerIcon } from './icons';

interface HeaderProps {
  userName: string;
  onMenuToggle: () => void;
}

const Header: React.FC<HeaderProps> = ({ userName, onMenuToggle }) => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <span className="font-bold text-lg text-indigo-600">Learning Tracker</span>
            <div className="hidden md:block ml-6">
              <span className="text-slate-700">{userName}</span>
            </div>
          </div>
          <div className="flex items-center">
            <button
              onClick={onMenuToggle}
              className="p-2 rounded-md text-slate-500 hover:text-slate-800 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
              aria-label="Open main menu"
            >
              <HamburgerIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
