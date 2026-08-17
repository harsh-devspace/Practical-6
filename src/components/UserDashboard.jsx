import React from 'react';

// UserDashboard component rendered when user IS logged in
const UserDashboard = ({ username, onLogout }) => {
  return (
    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl max-w-lg w-full">
      <div className="flex items-center justify-between pb-6 border-b border-slate-100">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center font-bold text-lg">
            {username.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Hello, {username}!</h2>
            <p className="text-xs text-emerald-600 font-medium">● Logged In</p>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="px-4 py-2 bg-rose-50 text-rose-600 border border-rose-200 hover:bg-rose-100 font-medium text-xs rounded-xl transition-colors"
        >
          Logout
        </button>
      </div>

      <div className="mt-6 space-y-4">
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
          <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Account Details
          </h3>
          <div className="space-y-1 text-sm">
            <p className="text-slate-600">
              User Status: <span className="font-semibold text-slate-800">Active</span>
            </p>
            <p className="text-slate-600">
              Role: <span className="font-semibold text-slate-800">Student Developer</span>
            </p>
            <p className="text-slate-600">
              Session Time: <span className="font-mono text-xs font-semibold text-indigo-600">{new Date().toLocaleTimeString()}</span>
            </p>
          </div>
        </div>

        <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl text-indigo-900 text-xs leading-relaxed">
          💡 <strong>Conditional Rendering in Action:</strong> This entire dashboard view is displayed because the state condition <code>isLoggedIn === true</code> is satisfied.
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
