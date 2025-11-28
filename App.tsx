
import React, { useState, useEffect, useRef } from 'react';
import { createChatSession, sendMessageToAI } from './services/geminiService';
import { Dashboard } from './components/Dashboard';
import { DistractionZone } from './components/DistractionZone';
import { Emergency } from './components/Emergency';
import { GossipRoom } from './components/GossipRoom';
import { CreativeStudio } from './components/CreativeStudio';
import { Chat } from '@google/genai';
import { Message, UserDetails, MoodType, MoodEntry } from './types';

// Icons
const HomeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;
const DashboardIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>;
const GameIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const AlertIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>;
const SendIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>;
const BackIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>;
const GossipIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" /></svg>;
const StudioIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>;

// Video Assets
const VIDEO_MAP: Record<string, string> = {
  nature: 'https://assets.mixkit.co/videos/preview/mixkit-white-clouds-on-the-sky-1249-large.mp4',
  rain: 'https://assets.mixkit.co/videos/preview/mixkit-rain-falling-on-the-water-1253-large.mp4',
  city: 'https://assets.mixkit.co/videos/preview/mixkit-night-sky-with-stars-time-lapse-1613-large.mp4',
  abstract: 'https://assets.mixkit.co/videos/preview/mixkit-pink-and-blue-ink-swirl-1193-large.mp4',
  funny: 'https://assets.mixkit.co/videos/preview/mixkit-pug-dog-looking-at-the-camera-4074-large.mp4'
};

// Meme Assets
const MEME_MAP: Record<string, string> = {
  leo_cheers: 'https://i.imgflip.com/1/1e7ql7.jpg',
  drake_yes: 'https://i.imgflip.com/1/30b1gx.jpg',
  success_kid: 'https://i.imgflip.com/1/2ybua0.jpg',
  cat_yell: 'https://i.imgflip.com/1/261o3j.jpg',
  side_eye: 'https://i.imgflip.com/1/4t0m5.jpg',
  roll_safe: 'https://i.imgflip.com/1/1h7in3.jpg',
  harold_pain: 'https://i.imgflip.com/1/gk5el.jpg',
  doge: 'https://i.imgflip.com/1/4k715.jpg',
  default: 'https://i.imgflip.com/1/1g8my4.jpg' // One Does Not Simply
};

// Background Theme Assets (Static High Quality)
const THEME_MAP: Record<string, string> = {
  anime_grass: 'https://images.unsplash.com/photo-1623838936854-386663f72159?q=80&w=1974&auto=format&fit=crop', 
  sunset_dream: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop', 
  rainy_window: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=1974&auto=format&fit=crop', 
  galaxy: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2094&auto=format&fit=crop', 
  cozy_room: 'https://images.unsplash.com/photo-1595867272216-95f2d6c41b8c?q=80&w=2070&auto=format&fit=crop', 
  dark_forest: 'https://images.unsplash.com/photo-1478553250106-9323c683f233?q=80&w=2070&auto=format&fit=crop', 
  neon_city: 'https://images.unsplash.com/photo-1555685812-4b943f1cb0eb?q=80&w=2070&auto=format&fit=crop', 
  default: 'https://images.unsplash.com/photo-1614850523060-8da1d56ae167?q=80&w=2070&auto=format&fit=crop' // Updated holographic
};

// Mood Color Overlay Helper
const getMoodOverlay = (mood: MoodType): string => {
  switch (mood) {
    case 'happy': return 'bg-pink-500/30';
    case 'excited': return 'bg-blue-600/30';
    case 'relaxed': return 'bg-green-300/30';
    case 'confident': return 'bg-purple-600/30';
    case 'hopeful': return 'bg-yellow-200/30';
    
    case 'neutral': return 'bg-gray-400/30';
    case 'tired': return 'bg-indigo-900/30';
    case 'bored': return 'bg-gray-500/30';
    case 'shy': return 'bg-pink-200/30';
    case 'awkward': return 'bg-orange-300/30';

    case 'sad': return 'bg-yellow-500/25'; // Custom yellow request for sad
    case 'frustrated': return 'bg-green-600/30';
    case 'anxious': return 'bg-purple-300/30';
    case 'broken': return 'bg-purple-400/30';
    case 'heartbroken': return 'bg-red-800/30';
    case 'cry': return 'bg-sky-400/30';
    case 'angry': return 'bg-red-600/30';
    case 'lonely': return 'bg-blue-800/30';
    case 'guilty': return 'bg-gray-700/30';
    case 'embarrassed': return 'bg-red-300/30';
    case 'jealous': return 'bg-green-800/30';

    default: return 'bg-black/20';
  }
};

// Updated Onboarding Background
const ONBOARDING_BG = "https://images.unsplash.com/photo-1620121692029-d088224ddc74?q=80&w=2532&auto=format&fit=crop";

// Landing Page Component
const LandingPage = ({ onStart }: { onStart: () => void }) => {
  return (
    <div 
      className="flex flex-col items-center justify-center h-screen w-full p-8 text-white animate-fade-in relative overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${ONBOARDING_BG})` }}
    >
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"></div>

      <div className="z-10 text-center flex flex-col items-center">
        <h1 className="text-7xl font-extrabold mb-2 tracking-tighter text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
          Real one
        </h1>
        <p className="text-xl text-white/90 mb-12 tracking-wide font-light drop-shadow-md">Your Aesthetic AI Soulmate</p>
        
        <div className="glass-panel p-8 rounded-[2rem] shadow-2xl w-full max-w-sm flex flex-col gap-4 backdrop-blur-xl border border-white/30 bg-white/10">
           <div className="w-16 h-16 bg-white/20 rounded-full mx-auto flex items-center justify-center text-3xl mb-4 shadow-inner ring-2 ring-white/30">
             ✨
           </div>
           <p className="text-sm text-center text-white/90 mb-2 font-medium">Connect deeply. Vibe freely. Grow daily.</p>
           <button 
             onClick={onStart}
             className="w-full py-4 bg-white text-black font-bold text-lg rounded-xl shadow-lg hover:scale-[1.02] transition-transform active:scale-95"
           >
             Login / Get Started
           </button>
        </div>
      </div>
    </div>
  );
};

// Onboarding Component
const Onboarding = ({ onComplete, onBack }: { onComplete: (data: UserDetails) => void, onBack: () => void }) => {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<UserDetails>({});
  
  // OTP State
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handleGenderSelect = (gender: string) => {
    setFormData({ ...formData, gender });
    setTimeout(() => handleNext(), 300);
  };

  const steps = [
    { name: 'name', label: "Let's setup your profile. Name?", type: 'text', placeholder: 'Your Name' },
    { name: 'email', label: "What's your Email ID?", type: 'email', placeholder: 'you@example.com' },
    { name: 'age', label: "How old are you?", type: 'number', placeholder: 'Age' },
    { name: 'gender', label: "Gender Identity? ⚧️", type: 'select', options: ['Female', 'Male', 'Non-binary', 'Other'] },
    { name: 'mobile', label: "Mobile Number 📱", type: 'tel', placeholder: 'For emergencies' },
    { name: 'country', label: "Where are you from? 🌍", type: 'text', placeholder: 'Country' },
    { name: 'hobby', label: "Favorite Hobby? 🪁", type: 'text', placeholder: 'Reading, Gaming, etc.' },
    { name: 'dob', label: "Birthday? 🎂", type: 'date', placeholder: '' },
    { name: 'favColor', label: "Favorite Color? 🎨", type: 'text', placeholder: 'e.g. Pastel Pink' },
    { name: 'favFood', label: "Favorite Food? 🍔", type: 'text', placeholder: 'e.g. Pizza' },
    { name: 'favCelebrity', label: "Fav Celebrity? 🌟", type: 'text', placeholder: 'e.g. Taylor Swift' },
    { name: 'favTvShow', label: "Fav TV Show? 📺", type: 'text', placeholder: 'e.g. Stranger Things' },
    { name: 'favDay', label: "Fav Day? 📅", type: 'text', placeholder: 'e.g. Friday' },
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      onComplete({ ...formData, onboarded: true });
    }
  };
  
  const handlePrevious = () => {
    if (step > 0) {
      setStep(step - 1);
    } else {
      onBack();
    }
  };

  const handleSendOtp = () => {
    if (!formData.email) return;
    setIsVerifying(true);
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(code);
    setTimeout(() => {
      setIsVerifying(false);
      setOtpSent(true);
    }, 2000);
  };

  const handleVerifyOtp = () => {
    if (otpInput.length < 4) return;
    setIsVerifying(true);
    if (otpInput === generatedOtp || otpInput === '1234') {
        setTimeout(() => {
            setIsVerifying(false);
            setEmailVerified(true);
            setTimeout(() => handleNext(), 1000);
        }, 1500);
    } else {
        setTimeout(() => {
            setIsVerifying(false);
            alert("Incorrect OTP! Try again.");
        }, 1000);
    }
  };

  const currentField = steps[step];

  return (
    <div 
      className="flex flex-col items-center justify-center min-h-screen p-6 text-white animate-fade-in w-full relative bg-cover bg-center"
      style={{ backgroundImage: `url(${ONBOARDING_BG})` }}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[5px]"></div>
      
      <button 
        onClick={handlePrevious} 
        className="absolute top-6 left-6 bg-white/20 p-3 rounded-full hover:bg-white/30 transition text-white backdrop-blur-md z-50 border border-white/20"
      >
        <BackIcon />
      </button>

      <div className="glass-panel p-8 rounded-[2rem] w-full max-w-md shadow-2xl relative bg-white/10 border border-white/30">
        <div className="w-full bg-white/20 h-2 rounded-full mb-8">
          <div className="bg-white h-2 rounded-full transition-all duration-500 shadow-[0_0_10px_rgba(255,255,255,0.8)]" style={{ width: `${((step + 1) / steps.length) * 100}%` }}></div>
        </div>
        
        <h2 className="text-3xl font-bold mb-6 text-center drop-shadow-sm">{currentField.label}</h2>
        
        {currentField.name === 'email' ? (
           <div className="flex flex-col gap-4">
              {!emailVerified ? (
                 <>
                    {!otpSent ? (
                        <>
                           <input
                              name="email"
                              type="email"
                              placeholder="you@example.com"
                              value={formData.email || ''}
                              onChange={handleChange}
                              className="w-full bg-black/20 border border-white/40 rounded-xl px-4 py-4 text-white placeholder-white/60 outline-none focus:bg-white/20 transition-all text-xl focus:border-white"
                              autoFocus
                           />
                           <button
                              onClick={handleSendOtp}
                              disabled={!formData.email || isVerifying}
                              className="w-full bg-white text-indigo-900 font-bold py-4 rounded-xl shadow-lg hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 text-lg"
                           >
                              {isVerifying ? "Sending..." : "Send Verification OTP 📩"}
                           </button>
                        </>
                    ) : (
                        <>
                           <div className="bg-yellow-500/20 text-yellow-100 p-3 rounded-xl text-center border border-yellow-500/30 animate-pulse">
                              🔔 <b>Ping!</b> Your Verification Code is: <span className="font-bold text-white text-lg ml-1">{generatedOtp}</span>
                           </div>
                           <div className="text-center text-sm text-white/80 mb-2">Code sent to {formData.email}</div>
                           <input
                              type="text"
                              placeholder="Enter OTP"
                              value={otpInput}
                              onChange={(e) => setOtpInput(e.target.value)}
                              className="w-full bg-black/20 border border-white/40 rounded-xl px-4 py-4 text-white placeholder-white/60 outline-none focus:bg-white/20 transition-all text-center text-2xl tracking-widest focus:border-white"
                              maxLength={6}
                           />
                           <button
                              onClick={handleVerifyOtp}
                              disabled={otpInput.length < 4 || isVerifying}
                              className="w-full bg-gradient-to-r from-green-400 to-green-600 text-white font-bold py-4 rounded-xl shadow-lg hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 text-lg"
                           >
                              {isVerifying ? "Verifying..." : "Verify OTP ✅"}
                           </button>
                           <button onClick={() => setOtpSent(false)} className="text-xs text-white/60 hover:text-white underline">Change Email</button>
                        </>
                    )}
                 </>
              ) : (
                  <div className="text-center py-8">
                     <div className="text-6xl mb-4 animate-bounce">✅</div>
                     <h3 className="text-2xl font-bold">Verified!</h3>
                     <p className="text-white/80">Connecting your account...</p>
                  </div>
              )}
           </div>
        ) : currentField.type === 'select' ? (
           <div className="grid grid-cols-2 gap-4">
              {currentField.options?.map((opt) => (
                 <button
                    key={opt}
                    onClick={() => handleGenderSelect(opt)}
                    className={`py-6 rounded-xl font-bold text-lg transition-all shadow-md ${formData.gender === opt ? 'bg-white text-indigo-900 scale-105' : 'bg-white/20 text-white hover:bg-white/30'}`}
                 >
                    {opt}
                 </button>
              ))}
           </div>
        ) : (
           <>
              <input
                name={currentField.name}
                type={currentField.type}
                placeholder={currentField.placeholder}
                value={(formData as any)[currentField.name] || ''}
                onChange={handleChange}
                className="w-full bg-black/20 border border-white/40 rounded-xl px-4 py-4 text-white placeholder-white/60 outline-none focus:bg-white/20 transition-all mb-8 text-xl focus:border-white"
                autoFocus
              />
              <button
                onClick={handleNext}
                disabled={!(formData as any)[currentField.name]}
                className="w-full bg-white text-indigo-900 font-bold py-4 rounded-xl shadow-lg hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:scale-100 text-lg"
              >
                {step === steps.length - 1 ? "Complete Setup ✨" : "Next ➡️"}
              </button>
           </>
        )}
      </div>
    </div>
  );
};

// Mood Spill Component
const MoodSpill = ({ onMoodSelect }: { onMoodSelect: (mood: MoodType) => void }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const moods: { type: MoodType; emoji: string; label: string; color: string }[] = [
    { type: 'happy', emoji: '😄', label: 'Happy', color: 'bg-pink-400' },
    { type: 'excited', emoji: '🤩', label: 'Excited', color: 'bg-blue-400' },
    { type: 'relaxed', emoji: '😌', label: 'Relaxed', color: 'bg-green-300' },
    { type: 'confident', emoji: '😎', label: 'Confident', color: 'bg-purple-600' },
    { type: 'hopeful', emoji: '🤞', label: 'Hopeful', color: 'bg-yellow-200' },
    
    { type: 'neutral', emoji: '😐', label: 'Neutral', color: 'bg-gray-400' },
    { type: 'tired', emoji: '😴', label: 'Tired', color: 'bg-indigo-300' },
    { type: 'bored', emoji: '😒', label: 'Bored', color: 'bg-gray-500' },
    { type: 'shy', emoji: '🫣', label: 'Shy', color: 'bg-pink-200' },
    { type: 'awkward', emoji: '😬', label: 'Awkward', color: 'bg-orange-300' },

    { type: 'frustrated', emoji: '😤', label: 'Frustrated', color: 'bg-green-400' },
    { type: 'anxious', emoji: '😰', label: 'Anxious', color: 'bg-purple-300' },
    { type: 'sad', emoji: '😔', label: 'Sad', color: 'bg-yellow-400' },
    { type: 'cry', emoji: '🥺', label: 'About to Cry', color: 'bg-sky-400' },
    { type: 'lonely', emoji: '🙍', label: 'Lonely', color: 'bg-blue-800' },
    { type: 'angry', emoji: '😡', label: 'Angry', color: 'bg-red-600' },
    { type: 'guilty', emoji: '😣', label: 'Guilty', color: 'bg-gray-700' },
    { type: 'embarrassed', emoji: '😳', label: 'Embarrassed', color: 'bg-red-300' },
    { type: 'jealous', emoji: '😒', label: 'Jealous', color: 'bg-green-800' },
    { type: 'heartbroken', emoji: '💔', label: 'Heartbroken', color: 'bg-red-800' },
    { type: 'broken', emoji: '🥀', label: 'Broken', color: 'bg-purple-900' },
  ];

  const filteredMoods = moods.filter(m => m.label.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="flex flex-col items-center min-h-screen p-4 animate-fade-in bg-gradient-to-tr from-purple-900 to-indigo-800 w-full">
      <div className="sticky top-0 bg-purple-900/90 backdrop-blur-lg w-full z-20 py-4 text-center">
        <h1 className="text-4xl font-extrabold text-white mb-2 drop-shadow-lg">Spill Your Mood ✨</h1>
        <p className="text-lg text-white/80 mb-4">How are you feeling right now?</p>
        
        <div className="max-w-md mx-auto relative">
           <input 
             type="text"
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
             placeholder="Search emotions..."
             className="w-full bg-white/20 border border-white/30 rounded-full px-5 py-3 text-white placeholder-white/50 outline-none focus:bg-white/30 transition-all text-center"
           />
           <span className="absolute right-4 top-3 text-white/50">🔍</span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full max-w-4xl pb-10 mt-6">
        {filteredMoods.map((m) => (
          <button
            key={m.type}
            onClick={() => onMoodSelect(m.type)}
            className={`${m.color} bg-opacity-90 hover:bg-opacity-100 hover:scale-105 transition-all p-6 rounded-3xl shadow-lg flex flex-col items-center justify-center h-40 border-2 border-white/20`}
          >
            <span className="text-5xl mb-3">{m.emoji}</span>
            <span className="text-white font-bold text-lg shadow-black drop-shadow-md">{m.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

// Mood Reason Input Component
const MoodReasonInput = ({ mood, onSubmit }: { mood: MoodType, onSubmit: (reason: string) => void }) => {
  const [reason, setReason] = useState('');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-fade-in overflow-y-auto">
      <div className="bg-white/90 rounded-[2.5rem] p-8 max-w-md w-full shadow-2xl border border-white/50 text-center my-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Tell me more... 💭</h2>
        <p className="text-gray-600 mb-6">Why are you feeling {mood}? (So I can help!)</p>
        
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="I failed my test... / I got a promotion... / I'm just bored..."
          className="w-full bg-gray-100 rounded-xl p-4 text-gray-800 mb-6 focus:ring-2 ring-purple-400 outline-none resize-none h-32 text-lg"
          autoFocus
        />
        
        <div className="flex gap-4">
          <button 
            onClick={() => onSubmit("")}
            className="flex-1 bg-gray-200 text-gray-600 font-bold py-3 rounded-xl hover:bg-gray-300 transition-all"
          >
            Skip
          </button>
          <button 
            onClick={() => onSubmit(reason)}
            className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 rounded-xl hover:opacity-90 transition-all shadow-lg"
          >
            Start Chat 🚀
          </button>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  // Application State
  const [view, setView] = useState<'landing' | 'onboarding' | 'moodSpill' | 'reason' | 'chat' | 'dashboard' | 'games' | 'emergency' | 'gossip' | 'studio'>('landing');
  const [mood, setMood] = useState<MoodType>('neutral');
  const [currentTheme, setCurrentTheme] = useState<string>('default');
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [userData, setUserData] = useState<UserDetails>({});
  const [showGrateful, setShowGrateful] = useState(false);
  
  const [moodHistory, setMoodHistory] = useState<MoodEntry[]>([]);

  const chatSessionRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load User Data & History
  useEffect(() => {
    // Updated keys for Real one
    const storedUser = localStorage.getItem('real_one_user_details');
    const storedHistory = localStorage.getItem('real_one_mood_history');
    
    if (storedUser) {
      setUserData(JSON.parse(storedUser));
      // If user exists, default to moodSpill, skipping landing/onboarding
      setView('moodSpill');
    } else {
      // If no user, show Landing Page first
      setView('landing');
    }

    if (storedHistory) {
      setMoodHistory(JSON.parse(storedHistory));
    } else {
      // Default fake history for demo purposes if empty
      setMoodHistory([
        { day: 'Mon', score: 6, mood: 'neutral' },
        { day: 'Tue', score: 8, mood: 'happy' },
        { day: 'Wed', score: 4, mood: 'sad' },
        { day: 'Thu', score: 7, mood: 'excited' },
        { day: 'Fri', score: 5, mood: 'tired' },
      ]);
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleLandingStart = () => {
    setView('onboarding');
  };
  
  const handleOnboardingBack = () => {
    setView('landing');
  };

  const handleOnboardingComplete = (data: UserDetails) => {
    setUserData(data);
    localStorage.setItem('real_one_user_details', JSON.stringify(data));
    setView('moodSpill');
  };
  
  const handleLogout = () => {
    localStorage.removeItem('real_one_user_details');
    localStorage.removeItem('real_one_mood_history');
    setUserData({});
    setMoodHistory([]);
    setMessages([]);
    setMood('neutral');
    setCurrentTheme('default');
    setView('landing');
  };

  const handleMoodSelect = (selectedMood: MoodType) => {
    setMood(selectedMood);
    setView('reason');
    
    // Set initial theme based on mood
    const m = selectedMood;
    if (['happy', 'excited', 'confident', 'hopeful'].includes(m)) setCurrentTheme('anime_grass');
    else if (['sad', 'cry', 'lonely', 'heartbroken', 'broken'].includes(m)) setCurrentTheme('rainy_window');
    else if (['anxious', 'guilty', 'embarrassed'].includes(m)) setCurrentTheme('dark_forest');
    else if (['angry', 'jealous', 'frustrated'].includes(m)) setCurrentTheme('neon_city');
    else setCurrentTheme('default');
  };

  const handleReasonSubmit = async (reason: string) => {
    setView('chat');

    try {
      chatSessionRef.current = createChatSession(userData, moodHistory);
      
      setIsLoading(true);
      const moodPrompt = `[SYSTEM: User just opened the app. Mood: ${mood}. Reason they provided: "${reason || 'No reason given'}". Provide a warm welcome, offer a real-life solution if there's a problem, and be supportive.]`;
      
      const response = await sendMessageToAI(chatSessionRef.current, moodPrompt);
      const botMsg: Message = { 
        id: Date.now().toString(), 
        role: 'model', 
        text: response.text, 
        timestamp: new Date(),
        videoUrl: response.videoVibe && response.videoVibe !== 'none' ? VIDEO_MAP[response.videoVibe] : undefined,
        memeUrl: response.memeId && response.memeId !== 'none' ? MEME_MAP[response.memeId] : undefined,
        bigEmoji: response.bigEmoji
      };
      setMessages([botMsg]);
      setIsLoading(false);
      
      if (response.visualTheme && THEME_MAP[response.visualTheme]) {
        setCurrentTheme(response.visualTheme);
      }

      // Log to history and persist
      const scoreMap: Record<string, number> = { 
          'happy': 9, 'excited': 10, 'relaxed': 8, 'confident': 9, 'hopeful': 8,
          'neutral': 6, 'tired': 4, 'bored': 5, 'awkward': 5, 'shy': 5,
          'anxious': 3, 'frustrated': 3, 'embarrassed': 3,
          'sad': 2, 'lonely': 2, 'angry': 2, 'guilty': 2, 'jealous': 2,
          'broken': 1, 'heartbroken': 1, 'cry': 1
      };
      
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const today = days[new Date().getDay()];

      setMoodHistory(prev => {
        const newEntry = { day: today, score: scoreMap[mood] || 5, mood: mood };
        const newHistory = [...prev, newEntry];
        if (newHistory.length > 7) newHistory.shift();
        
        localStorage.setItem('real_one_mood_history', JSON.stringify(newHistory));
        return newHistory;
      });

    } catch (e) {
      console.error("Failed to init chat", e);
      setIsLoading(false);
    }
  };

  const handleSendMessage = async (text: string) => {
    if (!chatSessionRef.current || !text.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', text, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await sendMessageToAI(chatSessionRef.current, text);
      const botMsg: Message = { 
        id: (Date.now() + 1).toString(), 
        role: 'model', 
        text: response.text, 
        timestamp: new Date(),
        videoUrl: response.videoVibe && response.videoVibe !== 'none' ? VIDEO_MAP[response.videoVibe] : undefined,
        memeUrl: response.memeId && response.memeId !== 'none' ? MEME_MAP[response.memeId] : undefined,
        bigEmoji: response.bigEmoji
      };
      setMessages(prev => [...prev, botMsg]);
      
      setMood(response.detectedMood);
      if (response.visualTheme && THEME_MAP[response.visualTheme]) {
        setCurrentTheme(response.visualTheme);
      }
      
      if (response.collectedData) {
        const updatedUser = { ...userData, ...response.collectedData };
        setUserData(updatedUser);
        localStorage.setItem('real_one_user_details', JSON.stringify(updatedUser));
      }

      if (response.suggestedAction === 'meme' || response.suggestedAction === 'game') {
        setTimeout(() => setView('games'), 4000); 
      } else if (response.suggestedAction === 'emergency') {
        setView('emergency');
      }

    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    if (view === 'chat' || view === 'games' || view === 'dashboard' || view === 'emergency' || view === 'gossip' || view === 'studio') {
      setView('moodSpill');
      setMessages([]); 
    }
  };

  if (view === 'landing') return <LandingPage onStart={handleLandingStart} />;
  if (view === 'onboarding') return <Onboarding onComplete={handleOnboardingComplete} onBack={handleOnboardingBack} />;
  if (view === 'moodSpill') return <MoodSpill onMoodSelect={handleMoodSelect} />;
  if (view === 'reason') return <MoodReasonInput mood={mood} onSubmit={handleReasonSubmit} />;

  return (
    // Changed fixed inset-0 to min-h-screen relative to allow scrolling
    <div 
      className="min-h-screen w-full flex flex-col md:flex-row bg-cover bg-center font-outfit relative"
      style={{ backgroundImage: `url(${THEME_MAP[currentTheme]})` }}
    >
      {/* Mood Overlay Tint */}
      <div className={`fixed inset-0 backdrop-blur-[1px] transition-colors duration-1000 pointer-events-none ${getMoodOverlay(mood)}`}></div> 

      {/* Main Content Area */}
      <main className="flex-1 min-h-screen relative z-10 flex flex-col min-w-0">
        {/* Header - Sticky for easy access */}
        <header className="p-4 flex justify-between items-center z-10 shrink-0 sticky top-0">
          <div className="flex items-center gap-2 bg-white/20 p-2 rounded-full backdrop-blur-md">
            {/* Back button */}
            <button onClick={handleBack} className="bg-white/30 p-2 rounded-full hover:bg-white/50 transition text-white">
              <BackIcon />
            </button>
            <h1 className="text-3xl font-extrabold text-white tracking-tight drop-shadow-md pr-4">
               ✨ Real one
            </h1>
          </div>
          <button 
            onClick={() => setShowGrateful(true)}
            className="text-sm bg-white/40 hover:bg-white/60 text-white px-5 py-2 rounded-full transition-all font-bold shadow-sm border border-white/40 backdrop-blur-md"
          >
            🙏 Grateful
          </button>
        </header>

        {/* Dynamic Content */}
        <div className="flex-1 relative flex flex-col">
           {view === 'chat' && (
            <div className="flex-1 flex flex-col w-full max-w-3xl mx-auto relative h-[calc(100vh-80px)]">
              {/* Chat List - Scrollable within viewport to keep input fixed */}
              <div className="flex-1 overflow-y-auto p-4 space-y-6 pb-28 scrollbar-hide overscroll-none">
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} animate-fade-in`}>
                    <div className={`max-w-[85%] p-5 rounded-[2rem] text-lg shadow-md font-medium leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-gray-900/90 text-white rounded-br-none border border-white/20' 
                        : 'bg-white/90 text-gray-900 rounded-bl-none backdrop-blur-md border border-white/50'
                    }`}>
                      {msg.text}
                      
                      {/* Big Emoji Render */}
                      {msg.bigEmoji && (
                        <div className="mt-2 text-center text-7xl animate-bounce drop-shadow-lg">
                          {msg.bigEmoji}
                        </div>
                      )}
                    </div>
                    
                    {/* Video Render */}
                    {msg.videoUrl && (
                      <div className="mt-2 max-w-[85%] rounded-[2rem] overflow-hidden shadow-xl border-4 border-white/50 relative group">
                         <div className="absolute top-2 left-3 bg-black/40 text-white text-xs px-3 py-1 rounded-full backdrop-blur-md z-10">
                           ✨ Mood Boost
                         </div>
                         <video 
                           src={msg.videoUrl} 
                           autoPlay 
                           loop 
                           muted 
                           playsInline
                           className="w-full h-48 object-cover"
                         />
                      </div>
                    )}

                    {/* Meme Render */}
                    {msg.memeUrl && (
                       <div className="mt-2 max-w-[85%] rounded-[2rem] overflow-hidden shadow-xl border-4 border-white/50 relative group">
                          <div className="absolute top-2 left-3 bg-black/40 text-white text-xs px-3 py-1 rounded-full backdrop-blur-md z-10">
                            😹 Vibe Check
                          </div>
                          <img 
                            src={msg.memeUrl} 
                            alt="Meme" 
                            className="w-full h-auto object-contain max-h-[500px] bg-black/20"
                          />
                       </div>
                    )}
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                     <div className="bg-white/70 px-6 py-4 rounded-[2rem] rounded-bl-none animate-pulse text-gray-700 font-medium text-base border border-white/40">
                       Vibing... ☁️
                     </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
              
              {/* Typing Bar - Sticky at Bottom */}
              <div className="sticky bottom-4 left-0 right-0 z-20 px-4">
                <form 
                  onSubmit={(e) => { e.preventDefault(); handleSendMessage(input); }}
                  className="flex gap-3 glass-panel p-2 rounded-full shadow-2xl backdrop-blur-xl bg-white/20 border-white/40 max-w-3xl mx-auto"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type here..."
                    className="flex-1 bg-transparent border-none focus:ring-0 px-6 py-4 text-white placeholder-white/80 font-medium outline-none text-lg"
                    disabled={isLoading}
                  />
                  <button 
                    type="submit" 
                    disabled={isLoading || !input.trim()}
                    className="p-4 bg-white text-purple-600 rounded-full hover:bg-gray-100 hover:scale-105 transition-all disabled:opacity-50 disabled:scale-100 shadow-lg"
                  >
                    <SendIcon />
                  </button>
                </form>
              </div>
            </div>
          )}

          {view === 'dashboard' && <Dashboard moodHistory={moodHistory} userDetails={userData} onLogout={handleLogout} />}
          {view === 'games' && <DistractionZone currentMood={mood} userDetails={userData} />}
          {view === 'emergency' && <Emergency />}
          {view === 'gossip' && <GossipRoom />}
          {view === 'studio' && <CreativeStudio />}
        </div>
      </main>

      {/* Right Sidebar Navigation - Sticky */}
      <nav className="w-full md:w-24 h-24 md:h-screen fixed bottom-0 md:sticky md:top-0 glass-panel flex flex-row md:flex-col justify-center items-center gap-6 z-30 shadow-2xl backdrop-blur-xl border-t md:border-l border-white/30 bg-white/10 shrink-0">
        <NavButton active={view === 'chat'} onClick={() => setView('chat')} icon={<HomeIcon />} label="Chat" />
        <NavButton active={view === 'gossip'} onClick={() => setView('gossip')} icon={<GossipIcon />} label="Gossip" />
        <NavButton active={view === 'games'} onClick={() => setView('games')} icon={<GameIcon />} label="Vibe" />
        <NavButton active={view === 'studio'} onClick={() => setView('studio')} icon={<StudioIcon />} label="Studio" />
        <NavButton active={view === 'dashboard'} onClick={() => setView('dashboard')} icon={<DashboardIcon />} label="You" />
        <NavButton active={view === 'emergency'} onClick={() => setView('emergency')} icon={<AlertIcon />} label="Help" danger />
      </nav>

      {/* Gratefulness Modal */}
      {showGrateful && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-fade-in">
          <div className="bg-white/90 rounded-[2.5rem] p-10 max-w-md text-center shadow-2xl relative overflow-hidden border border-white/50">
            <div className="absolute top-0 left-0 w-full h-4 bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400"></div>
            <h2 className="text-5xl mb-6 animate-bounce">✨</h2>
            <h3 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-4">You Matter.</h3>
            <p className="text-gray-600 mb-10 leading-relaxed font-medium text-lg">
              Thank you for being here. Your vibe is unique and the world needs your light. 
              Remember to take it easy. 💖
            </p>
            <button 
              onClick={() => setShowGrateful(false)}
              className="w-full bg-gradient-to-r from-gray-900 to-gray-800 text-white font-bold py-5 rounded-2xl hover:scale-[1.02] transition-transform shadow-lg text-xl"
            >
              I am Grateful 🌸
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const NavButton = ({ active, onClick, icon, label, danger }: any) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center w-18 h-18 p-2 rounded-[1.2rem] transition-all duration-300 group ${
      active 
        ? danger ? 'bg-red-500 text-white shadow-red-500/50 shadow-lg scale-105' : 'bg-white text-gray-900 shadow-lg scale-105' 
        : danger ? 'text-red-300 hover:bg-red-500/20' : 'text-white hover:bg-white/20'
    }`}
  >
    <div className="transform group-hover:scale-110 transition-transform duration-300 scale-90">
       {icon}
    </div>
    <span className="text-[9px] font-bold uppercase tracking-wider mt-1">{label}</span>
  </button>
);

export default App;
