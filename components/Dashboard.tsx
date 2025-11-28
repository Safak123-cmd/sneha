
import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { MoodEntry, UserDetails } from '../types';

interface DashboardProps {
  moodHistory: MoodEntry[];
  userDetails: UserDetails;
  onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ moodHistory, userDetails, onLogout }) => {
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  return (
    <div className="flex flex-col h-full w-full max-w-2xl mx-auto p-4 overflow-y-auto scrollbar-hide relative">
      <h2 className="text-3xl font-bold text-white mb-6 drop-shadow-md">
        Welcome Back, {userDetails.name || 'Bestie'}! 🌟
      </h2>

      {/* User Card */}
      <div className="glass-panel p-6 rounded-3xl mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-gray-800 font-semibold text-lg">Your Profile</h3>
          <p className="text-sm text-gray-600">Mobile: {userDetails.mobile || 'Not set'}</p>
          <div className="flex gap-2 mt-2 flex-wrap">
            <span className="text-xs bg-pink-100 text-pink-600 px-2 py-1 rounded-full border border-pink-200">
               🎨 {userDetails.favColor || 'Color?'}
            </span>
            <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded-full border border-orange-200">
               🍜 {userDetails.favFood || 'Food?'}
            </span>
             <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full border border-blue-200">
               ⚽ {userDetails.hobby || 'Hobby?'}
            </span>
          </div>
        </div>
        <div className="text-4xl bg-white/50 p-3 rounded-full shadow-sm">
          👤
        </div>
      </div>

      {/* Weekly Mood Trend */}
      <div className="glass-panel p-6 rounded-3xl mb-6">
        <h3 className="text-gray-800 font-bold mb-4 flex items-center gap-2">
          📈 Mood Trends <span className="text-xs font-normal text-gray-500">(Last 7 Days)</span>
        </h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={moodHistory}>
              <defs>
                <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{fill: '#4B5563', fontSize: 12}} axisLine={false} tickLine={false} />
              <YAxis hide domain={[0, 10]} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Area type="monotone" dataKey="score" stroke="#8884d8" fillOpacity={1} fill="url(#colorScore)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <p className="text-center text-xs text-gray-500 mt-2">Keep reflecting, you're doing great!</p>
      </div>

      {/* Gentle Reminders */}
      <h3 className="text-white font-bold mb-4 text-xl">Self Care Menu 💖</h3>
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="glass-panel p-4 rounded-2xl flex flex-col items-center text-center transform hover:scale-105 transition-all">
          <span className="text-3xl mb-2">💧</span>
          <h4 className="font-bold text-gray-700">Hydration</h4>
          <p className="text-xs text-gray-500">Drink a glass of water now!</p>
        </div>
        <div className="glass-panel p-4 rounded-2xl flex flex-col items-center text-center transform hover:scale-105 transition-all">
          <span className="text-3xl mb-2">🧘‍♀️</span>
          <h4 className="font-bold text-gray-700">Breathe</h4>
          <p className="text-xs text-gray-500">Take 3 deep breaths.</p>
        </div>
        <div className="glass-panel p-4 rounded-2xl flex flex-col items-center text-center transform hover:scale-105 transition-all">
          <span className="text-3xl mb-2">😴</span>
          <h4 className="font-bold text-gray-700">Sleep</h4>
          <p className="text-xs text-gray-500">Aim for 8 hours tonight.</p>
        </div>
        <div className="glass-panel p-4 rounded-2xl flex flex-col items-center text-center transform hover:scale-105 transition-all">
          <span className="text-3xl mb-2">🚶</span>
          <h4 className="font-bold text-gray-700">Touch Grass</h4>
          <p className="text-xs text-gray-500">Take a short walk outside.</p>
        </div>
        {/* New Health Options */}
         <div className="glass-panel p-4 rounded-2xl flex flex-col items-center text-center transform hover:scale-105 transition-all">
          <span className="text-3xl mb-2">📓</span>
          <h4 className="font-bold text-gray-700">Journal</h4>
          <p className="text-xs text-gray-500">Write down 3 thoughts.</p>
        </div>
         <div className="glass-panel p-4 rounded-2xl flex flex-col items-center text-center transform hover:scale-105 transition-all">
          <span className="text-3xl mb-2">🙆‍♀️</span>
          <h4 className="font-bold text-gray-700">Stretch</h4>
          <p className="text-xs text-gray-500">Release that neck tension.</p>
        </div>
         <div className="glass-panel p-4 rounded-2xl flex flex-col items-center text-center transform hover:scale-105 transition-all">
          <span className="text-3xl mb-2">📵</span>
          <h4 className="font-bold text-gray-700">Detox</h4>
          <p className="text-xs text-gray-500">5 min screen break.</p>
        </div>
         <div className="glass-panel p-4 rounded-2xl flex flex-col items-center text-center transform hover:scale-105 transition-all">
          <span className="text-3xl mb-2">🍏</span>
          <h4 className="font-bold text-gray-700">Snack</h4>
          <p className="text-xs text-gray-500">Eat something healthy.</p>
        </div>
      </div>

      {/* Logout Button */}
      <div className="mb-24 flex justify-center">
        <button 
          onClick={() => setShowLogoutConfirm(true)}
          className="bg-red-500/20 hover:bg-red-500/30 text-red-100 font-bold py-3 px-8 rounded-full border border-red-500/30 transition-all flex items-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
          </svg>
          Logout
        </button>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white rounded-[2rem] p-8 max-w-sm w-full shadow-2xl text-center border border-gray-100">
            <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
              🚪
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Logging Out?</h3>
            <p className="text-gray-500 mb-8">
              Do you really want to logout? This will clear your current session data.
            </p>
            <div className="flex gap-3">
              <button 
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 py-3 px-4 rounded-xl bg-gray-100 text-gray-700 font-bold hover:bg-gray-200 transition-colors"
              >
                No, Stay
              </button>
              <button 
                onClick={onLogout}
                className="flex-1 py-3 px-4 rounded-xl bg-red-500 text-white font-bold hover:bg-red-600 transition-colors shadow-lg shadow-red-500/30"
              >
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
