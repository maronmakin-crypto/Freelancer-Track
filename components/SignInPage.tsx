
import React, { useState } from 'react';

interface SignInPageProps {
  onLogin: (name: string, trainingNumber: string) => boolean;
}

const SignInPage: React.FC<SignInPageProps> = ({ onLogin }) => {
  const [fullName, setFullName] = useState('');
  const [trainingNumber, setTrainingNumber] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    if (!fullName.trim() || !trainingNumber.trim()) {
      setError('Both fields are required.');
      return;
    }
    const success = onLogin(fullName, trainingNumber);
    if (!success) {
      setError('Invalid credentials. Please try again.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-100">
      <div className="w-full max-w-md p-8 m-4 space-y-8 bg-white rounded-xl shadow-lg">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-800">Freelance Learning Tracker</h1>
          <p className="mt-2 text-slate-500">Sign in to access your dashboard</p>
        </div>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="fullName" className="text-sm font-medium text-slate-700">
              Full Name
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3 py-2 mt-1 text-slate-900 bg-slate-50 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              aria-label="Full Name"
            />
          </div>
          <div>
            <label htmlFor="trainingNumber" className="text-sm font-medium text-slate-700">
              Training Number
            </label>
            <input
              id="trainingNumber"
              name="trainingNumber"
              type="text"
              required
              value={trainingNumber}
              onChange={(e) => setTrainingNumber(e.target.value)}
              className="w-full px-3 py-2 mt-1 text-slate-900 bg-slate-50 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              aria-label="Training Number"
            />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
              aria-label="Sign in to your account"
            >
              Sign In
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignInPage;
