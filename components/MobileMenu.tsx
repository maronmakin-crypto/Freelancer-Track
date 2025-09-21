
import React from 'react';
import { CloseIcon } from './icons';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose, onLogout }) => {
  const menuItems = ['Profile', 'My Progress', 'Settings'];

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-30 transition-opacity ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      ></div>
      
      {/* Menu Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-64 sm:w-72 bg-white shadow-xl z-40 transform transition-transform ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-menu-title"
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b">
            <h2 id="mobile-menu-title" className="text-lg font-semibold text-slate-800">
              Menu
            </h2>
            <button
              onClick={onClose}
              className="p-2 rounded-md text-slate-500 hover:text-slate-800 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
              aria-label="Close menu"
            >
              <CloseIcon className="h-6 w-6" />
            </button>
          </div>
          <nav className="flex-grow p-4">
            <ul className="space-y-2">
              {menuItems.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                    aria-label={`Navigate to ${item}`}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="p-4 border-t">
            <button
              onClick={onLogout}
              className="w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-700 hover:bg-red-50 hover:text-red-900"
              aria-label="Logout"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileMenu;
