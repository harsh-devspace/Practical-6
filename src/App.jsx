import React, { useState } from 'react';
import LoginForm from './components/LoginForm';
import UserDashboard from './components/UserDashboard';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState('');

  const handleLogin = (name) => {
    setCurrentUser(name);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser('');
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-center items-center p-4">
      {/* Header Badge */}
      <div className="mb-6 text-center">
        <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-full border border-indigo-200 mb-2">
          Practical 6: Conditional Rendering
        </span>
        <h1 className="text-2xl font-extrabold text-slate-800">Login/Logout State Switcher</h1>
      </div>

      {/* Conditional Rendering using Ternary Operator */}
      {isLoggedIn ? (
        <UserDashboard username={currentUser} onLogout={handleLogout} />
      ) : (
        <LoginForm onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;
