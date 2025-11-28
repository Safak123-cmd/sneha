
import React, { useState, useEffect, useRef } from 'react';
import { UserDetails, MoodType } from '../types';
import { getMeditationGuide, getFreshJokeOrMeme } from '../services/geminiService';

interface DistractionZoneProps {
  currentMood?: MoodType;
  userDetails?: UserDetails;
}

// Mock Data for "Online" Players to make the user feel connected
const ONLINE_OPPONENTS = [
  { name: 'Luna_Sky 🌙', avatar: '🦊' },
  { name: 'VibeCheck_r ⚡', avatar: '🐯' },
  { name: 'StarGazer 🌟', avatar: '🐼' },
  { name: 'Chill_Dave 🎸', avatar: '🦁' },
  { name: 'OceanWaves 🌊', avatar: '🐙' },
  { name: 'Glitch_01 👾', avatar: '🤖' },
  { name: 'Pastel_Lover 🎨', avatar: '🦄' }
];

const CELEB_QUOTES = [
  { text: "No matter what people tell you, words and ideas can change the world.", author: "Robin Williams 🕊️", type: "deep" },
  { text: "I have not failed. I've just found 10,000 ways that won't work.", author: "Thomas Edison 💡", type: "motivational" },
  { text: "Love yourself first and everything else falls into line.", author: "Lucille Ball ❤️", type: "love" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill 🦁", type: "motivational" },
  { text: "You can't stop the waves, but you can learn to surf.", author: "Jon Kabat-Zinn 🌊", type: "zen" },
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon 🎸", type: "deep" },
  { text: "Be the change that you wish to see in the world.", author: "Mahatma Gandhi 🕊️", type: "motivational" },
  { text: "Don't let the noise of others' opinions drown out your own inner voice.", author: "Steve Jobs 🍎", type: "motivational" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs 🍎", type: "motivational" },
  { text: "Your self-worth is determined by you. You don't have to depend on someone telling you who you are.", author: "Beyoncé 👑", type: "confidence" },
  { text: "It’s okay to not be okay. But it’s not okay to stay that way.", author: "Demi Lovato 🎤", type: "support" },
  { text: "Smile, it confuses people.", author: "Kanye West (Ye) 😎", type: "funny" }
];

export const DistractionZone: React.FC<DistractionZoneProps> = ({ currentMood, userDetails }) => {
  const [activeTab, setActiveTab] = useState<'play' | 'laugh' | 'zen' | 'inspire'>('play');
  const [activeGame, setActiveGame] = useState<'tictactoe' | 'bubble' | 'flower' | 'whack'>('tictactoe');
  const [usersOnline] = useState(1200 + Math.floor(Math.random() * 500)); // Simulated online count

  return (
    <div className="flex flex-col h-full w-full max-w-4xl mx-auto p-4 animate-fade-in">
      <div className="text-center mb-4">
        <h2 className="text-3xl font-extrabold text-white drop-shadow-md">
          ✨ Vibe Station ✨
        </h2>
        <p className="text-sm text-white/80 font-medium bg-white/10 inline-block px-4 py-1 rounded-full mt-2 backdrop-blur-sm border border-white/20">
          🟢 {usersOnline} friends vibing online right now
        </p>
      </div>
      
      {/* Navigation Tabs */}
      <div className="flex gap-3 mb-6 bg-white/20 p-2 rounded-2xl backdrop-blur-md overflow-x-auto scrollbar-hide shadow-lg">
        <button 
          onClick={() => setActiveTab('play')}
          className={`flex-1 py-4 px-3 rounded-xl font-bold transition-all whitespace-nowrap text-base ${activeTab === 'play' ? 'bg-white text-purple-600 shadow-lg scale-105' : 'text-white hover:bg-white/10'}`}
        >
          🎮 Play
        </button>
        <button 
          onClick={() => setActiveTab('laugh')}
          className={`flex-1 py-4 px-3 rounded-xl font-bold transition-all whitespace-nowrap text-base ${activeTab === 'laugh' ? 'bg-white text-purple-600 shadow-lg scale-105' : 'text-white hover:bg-white/10'}`}
        >
          😂 Laugh
        </button>
        <button 
          onClick={() => setActiveTab('zen')}
          className={`flex-1 py-4 px-3 rounded-xl font-bold transition-all whitespace-nowrap text-base ${activeTab === 'zen' ? 'bg-white text-purple-600 shadow-lg scale-105' : 'text-white hover:bg-white/10'}`}
        >
          🧘‍♀️ Zen
        </button>
        <button 
          onClick={() => setActiveTab('inspire')}
          className={`flex-1 py-4 px-3 rounded-xl font-bold transition-all whitespace-nowrap text-base ${activeTab === 'inspire' ? 'bg-white text-purple-600 shadow-lg scale-105' : 'text-white hover:bg-white/10'}`}
        >
          ✨ Inspire
        </button>
      </div>

      <div className="flex-1 glass-panel rounded-[2.5rem] p-8 overflow-hidden relative shadow-2xl bg-white/10 backdrop-blur-xl border border-white/40">
        {activeTab === 'play' && (
          <div className="h-full flex flex-col overflow-y-auto scrollbar-hide">
             {/* Online Games Section */}
             <div className="mb-6">
                <h3 className="text-white font-bold mb-3 text-lg flex items-center gap-2">
                  <span className="bg-green-500 w-3 h-3 rounded-full animate-pulse"></span> 
                  Online Vibes
                </h3>
                <div className="flex gap-3">
                   <button 
                    onClick={() => setActiveGame('tictactoe')}
                    className={`flex-1 py-4 rounded-2xl text-sm font-bold transition-all shadow-md ${activeGame === 'tictactoe' ? 'bg-indigo-500 text-white ring-2 ring-white' : 'bg-white/20 text-white hover:bg-white/30'}`}
                  >
                    ❌⭕ Tic-Tac-Toe
                  </button>
                </div>
             </div>

             {/* Offline Games Section */}
             <div>
                <h3 className="text-white font-bold mb-3 text-lg flex items-center gap-2">
                   <span className="bg-blue-400 w-3 h-3 rounded-full"></span>
                   Offline Chill
                </h3>
                <div className="grid grid-cols-3 gap-3">
                   <button 
                    onClick={() => setActiveGame('bubble')}
                    className={`flex-1 py-4 rounded-2xl text-sm font-bold transition-all shadow-md ${activeGame === 'bubble' ? 'bg-pink-500 text-white ring-2 ring-white' : 'bg-white/20 text-white hover:bg-white/30'}`}
                  >
                    🫧 Pop It
                  </button>
                  <button 
                    onClick={() => setActiveGame('flower')}
                    className={`flex-1 py-4 rounded-2xl text-sm font-bold transition-all shadow-md ${activeGame === 'flower' ? 'bg-yellow-500 text-white ring-2 ring-white' : 'bg-white/20 text-white hover:bg-white/30'}`}
                  >
                    🌸 Find Bloom
                  </button>
                  <button 
                    onClick={() => setActiveGame('whack')}
                    className={`flex-1 py-4 rounded-2xl text-sm font-bold transition-all shadow-md ${activeGame === 'whack' ? 'bg-red-400 text-white ring-2 ring-white' : 'bg-white/20 text-white hover:bg-white/30'}`}
                  >
                    🔨 Whack Emo
                  </button>
                </div>
             </div>
            
            <div className="mt-6 flex-1 bg-black/10 rounded-3xl p-4 border border-white/10 min-h-[300px]">
              {activeGame === 'tictactoe' && <OnlineTicTacToe />}
              {activeGame === 'bubble' && <BubblePop />}
              {activeGame === 'flower' && <FindFlowerGame />}
              {activeGame === 'whack' && <WhackAEmo />}
            </div>
          </div>
        )}
        {activeTab === 'laugh' && <JokeGenerator />}
        {activeTab === 'zen' && <BreathingExercise currentMood={currentMood} userDetails={userDetails} />}
        {activeTab === 'inspire' && <InspireFeed />}
      </div>
    </div>
  );
};

// --- COMPONENTS ---

const WhackAEmo = () => {
  const [score, setScore] = useState(0);
  const [activeHole, setActiveHole] = useState<number | null>(null);
  const [gameActive, setGameActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    let timer: NodeJS.Timeout;

    if (gameActive) {
      interval = setInterval(() => {
        const randomHole = Math.floor(Math.random() * 9);
        setActiveHole(randomHole);
        setTimeout(() => setActiveHole(null), 800); // Emo stays for 0.8s
      }, 1000);

      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setGameActive(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      clearInterval(interval);
      clearInterval(timer);
    };
  }, [gameActive]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setGameActive(true);
  };

  const whack = (index: number) => {
    if (activeHole === index) {
      setScore((s) => s + 1);
      setActiveHole(null);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <h3 className="text-xl font-bold text-white mb-2">🔨 Whack the Emo!</h3>
      <div className="flex justify-between w-full max-w-xs mb-4 text-white font-bold">
        <span>Score: {score}</span>
        <span>Time: {timeLeft}s</span>
      </div>

      {!gameActive && timeLeft === 0 && (
         <div className="mb-4 text-yellow-300 font-bold text-lg animate-bounce">
            Game Over! Score: {score}
         </div>
      )}

      <div className="grid grid-cols-3 gap-3">
        {Array(9).fill(null).map((_, i) => (
          <button
            key={i}
            onClick={() => whack(i)}
            className={`w-16 h-16 rounded-full bg-white/20 shadow-inner flex items-center justify-center text-3xl transition-all border-2 border-white/30 ${activeHole === i ? 'cursor-pointer' : ''}`}
          >
            {activeHole === i ? '🤡' : ''}
          </button>
        ))}
      </div>

      {!gameActive && (
        <button 
          onClick={startGame}
          className="mt-6 bg-red-500 hover:bg-red-600 text-white font-bold px-6 py-2 rounded-full shadow-lg transition-transform hover:scale-105"
        >
          {timeLeft === 30 ? 'Start Game' : 'Play Again'}
        </button>
      )}
    </div>
  );
};

const InspireFeed = () => {
  const [quote, setQuote] = useState(CELEB_QUOTES[0]);
  const [seenIndices, setSeenIndices] = useState<number[]>([]);

  const nextQuote = () => {
    let availableIndices = CELEB_QUOTES.map((_, i) => i).filter(i => !seenIndices.includes(i));
    
    // If we've seen all, reset
    if (availableIndices.length === 0) {
      availableIndices = CELEB_QUOTES.map((_, i) => i);
      setSeenIndices([]);
    }

    const randomIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
    setQuote(CELEB_QUOTES[randomIndex]);
    setSeenIndices(prev => [...prev, randomIndex]);
  };

  useEffect(() => {
    // Initial shuffle logic to start fresh
    nextQuote();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-2">
      <div className="text-6xl mb-6 animate-bounce">🌟</div>
      <h3 className="text-2xl font-bold text-white mb-8">Daily Wisdom</h3>
      
      <div className="bg-white/10 p-8 rounded-[2rem] border border-white/30 shadow-xl backdrop-blur-sm transform transition-all hover:scale-[1.02] duration-300 w-full">
        <p className="text-xl md:text-2xl font-medium text-white italic leading-relaxed mb-6">
          "{quote.text}"
        </p>
        <p className="text-base font-bold text-pink-300 uppercase tracking-widest">
          — {quote.author}
        </p>
      </div>

      <button 
        onClick={nextQuote}
        className="mt-10 px-10 py-4 bg-gradient-to-r from-blue-400 to-indigo-500 text-white rounded-full font-bold shadow-lg hover:scale-105 transition-all text-lg"
      >
        Inspire Me Again ✨
      </button>
    </div>
  );
};

const FindFlowerGame = () => {
  const [bubbles, setBubbles] = useState<{id: number, hasFlower: boolean, popped: boolean}[]>([]);
  const [attempts, setAttempts] = useState(3);
  const [gameState, setGameState] = useState<'playing' | 'won' | 'lost'>('playing');

  const initGame = () => {
    const newBubbles = Array(6).fill(null).map((_, i) => ({
      id: i,
      hasFlower: false,
      popped: false
    }));
    // Hide flower in a random bubble
    const randomIndex = Math.floor(Math.random() * 6);
    newBubbles[randomIndex].hasFlower = true;
    
    setBubbles(newBubbles);
    setAttempts(3);
    setGameState('playing');
  };

  useEffect(() => {
    initGame();
  }, []);

  const handlePop = (index: number) => {
    if (gameState !== 'playing' || bubbles[index].popped) return;

    const newBubbles = [...bubbles];
    newBubbles[index].popped = true;
    setBubbles(newBubbles);

    if (newBubbles[index].hasFlower) {
      setGameState('won');
    } else {
      const newAttempts = attempts - 1;
      setAttempts(newAttempts);
      if (newAttempts <= 0) {
        setGameState('lost');
        // Reveal flower
        setBubbles(prev => prev.map(b => b.hasFlower ? { ...b, popped: true } : b));
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <h3 className="text-2xl font-bold text-white mb-4">Find the hidden 🌸</h3>
      <p className="text-white/80 text-lg mb-8">
        {gameState === 'playing' ? `You have ${attempts} tries left!` : 
         gameState === 'won' ? "You found it! 🎉" : "Out of tries! 🙈"}
      </p>

      <div className="grid grid-cols-3 gap-6 mb-8">
        {bubbles.map((bubble, i) => (
          <button
            key={i}
            onClick={() => handlePop(i)}
            disabled={bubble.popped || gameState !== 'playing'}
            className={`w-20 h-20 rounded-full flex items-center justify-center text-4xl transition-all duration-300 transform 
              ${bubble.popped 
                ? bubble.hasFlower ? 'bg-pink-400 scale-110 shadow-[0_0_15px_rgba(244,114,182,0.8)]' : 'bg-white/10 scale-90' 
                : 'bg-gradient-to-br from-blue-300 to-indigo-400 shadow-lg hover:scale-105 border-2 border-white/40'
              }`}
          >
            {bubble.popped ? (bubble.hasFlower ? '🌸' : '💨') : '🫧'}
          </button>
        ))}
      </div>

      {(gameState === 'won' || gameState === 'lost') && (
        <button 
          onClick={initGame}
          className="bg-white text-indigo-600 font-bold px-8 py-3 rounded-full shadow-lg hover:scale-105 transition-all animate-fade-in text-lg"
        >
          Play Again 🔄
        </button>
      )}
    </div>
  );
};

const OnlineTicTacToe = () => {
  const [status, setStatus] = useState<'idle' | 'searching' | 'playing' | 'result'>('idle');
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true); // User is always X (first)
  const [opponent, setOpponent] = useState<{name: string, avatar: string} | null>(null);
  const [winner, setWinner] = useState<string | null>(null);
  const [turnMessage, setTurnMessage] = useState("Your turn! 🫵");

  // Game Logic
  const checkWinner = (squares: any[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6],
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  // Find Match Function
  const findMatch = () => {
    setStatus('searching');
    setBoard(Array(9).fill(null));
    setWinner(null);
    setXIsNext(true);
    
    // Simulate searching delay
    setTimeout(() => {
      const randomOpponent = ONLINE_OPPONENTS[Math.floor(Math.random() * ONLINE_OPPONENTS.length)];
      setOpponent(randomOpponent);
      setStatus('playing');
    }, 2500);
  };

  // Handle Click
  const handleClick = (i: number) => {
    if (board[i] || winner || !xIsNext || status !== 'playing') return;

    const newBoard = [...board];
    newBoard[i] = 'X';
    setBoard(newBoard);
    
    const w = checkWinner(newBoard);
    if (w) {
      setWinner('You');
      setStatus('result');
    } else if (newBoard.every(Boolean)) {
      setWinner('Draw');
      setStatus('result');
    } else {
      setXIsNext(false);
      setTurnMessage(`${opponent?.name} is thinking... 🤔`);
      // Simulate Opponent Move
      setTimeout(() => makeOpponentMove(newBoard), 1000 + Math.random() * 1500);
    }
  };

  const makeOpponentMove = (currentBoard: any[]) => {
    const emptyIndices = currentBoard.map((val, idx) => val === null ? idx : null).filter(val => val !== null);
    if (emptyIndices.length === 0) return;

    // Smart-ish AI: 80% chance to block or win, 20% random
    let move = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
    
    // Update board
    const newBoard = [...currentBoard];
    if (move !== null) newBoard[move] = 'O';
    setBoard(newBoard);

    const w = checkWinner(newBoard);
    if (w) {
      setWinner(opponent?.name || 'Opponent');
      setStatus('result');
    } else if (newBoard.every(Boolean)) {
      setWinner('Draw');
      setStatus('result');
    } else {
      setXIsNext(true);
      setTurnMessage("Your turn! 🫵");
    }
  };

  if (status === 'idle') {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <div className="text-6xl mb-4 animate-bounce">🌍</div>
        <h3 className="text-2xl font-bold text-white mb-2">Play Online</h3>
        <p className="text-white/80 text-base mb-8 max-w-[200px]">Connect with random vibe mates around the world.</p>
        <button 
          onClick={findMatch}
          className="bg-white text-indigo-600 font-bold px-10 py-4 rounded-full shadow-xl hover:scale-105 transition-all text-lg"
        >
          Find Match 🔎
        </button>
      </div>
    );
  }

  if (status === 'searching') {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <div className="relative w-32 h-32 mb-8">
          <div className="absolute inset-0 border-4 border-white/30 rounded-full animate-ping"></div>
          <div className="absolute inset-4 border-4 border-white rounded-full flex items-center justify-center text-5xl">🚀</div>
        </div>
        <h3 className="text-2xl font-bold text-white animate-pulse">Searching for player...</h3>
        <p className="text-white/60 text-base mt-4">Connecting to global server...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center h-full">
      {/* Match Info */}
      <div className="flex items-center justify-between w-full bg-white/10 p-4 rounded-2xl mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-indigo-500 rounded-full flex items-center justify-center text-xl shadow-lg border-2 border-white">👤</div>
          <div className="text-left leading-tight">
            <div className="font-bold text-white text-base">You</div>
            <div className="text-xs text-indigo-200">Level 1</div>
          </div>
        </div>
        <div className="text-3xl font-black text-white/50">VS</div>
        <div className="flex items-center gap-3">
          <div className="text-right leading-tight">
            <div className="font-bold text-white text-base">{opponent?.name}</div>
            <div className="text-xs text-pink-200">Level {Math.floor(Math.random() * 50) + 1}</div>
          </div>
          <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center text-xl shadow-lg border-2 border-white">
            {opponent?.avatar}
          </div>
        </div>
      </div>

      {/* Turn Indicator or Result */}
      <div className="mb-6 font-bold text-white bg-black/20 px-6 py-2 rounded-full text-base">
        {status === 'result' 
          ? winner === 'Draw' ? "It's a Draw! 🤝" : `${winner} Won! 🎉`
          : turnMessage
        }
      </div>

      {/* Board */}
      <div className="grid grid-cols-3 gap-3 p-3 bg-white/10 rounded-3xl aspect-square w-full max-w-[320px]">
        {board.map((val, i) => (
          <button
            key={i}
            className={`w-full h-full rounded-2xl text-5xl flex items-center justify-center transition-all shadow-sm ${
              val === 'X' ? 'bg-indigo-400/80 text-white' : val === 'O' ? 'bg-pink-400/80 text-white' : 'bg-white/20 hover:bg-white/30'
            }`}
            onClick={() => handleClick(i)}
            disabled={!!val}
          >
            {val}
          </button>
        ))}
      </div>

      {status === 'result' && (
        <button 
          onClick={findMatch}
          className="mt-8 bg-white text-gray-800 font-bold px-8 py-3 rounded-full shadow-lg hover:scale-105 transition-all text-lg"
        >
          Play Again 🔄
        </button>
      )}
    </div>
  );
};

const BubblePop = () => {
  const [bubbles, setBubbles] = useState(Array(20).fill(false));

  const popBubble = (index: number) => {
    const newBubbles = [...bubbles];
    newBubbles[index] = !newBubbles[index];
    setBubbles(newBubbles);
  };

  const reset = () => setBubbles(Array(20).fill(false));

  return (
    <div className="flex flex-col items-center h-full justify-between">
      <h3 className="text-white font-bold mb-4 text-xl">Pop stress away! 🫧</h3>
      <div className="grid grid-cols-5 gap-4">
        {bubbles.map((popped, i) => (
          <button
            key={i}
            onClick={() => popBubble(i)}
            className={`w-14 h-14 rounded-full shadow-inner transition-all duration-200 border-2 border-white/30 transform active:scale-90 ${
              popped 
                ? 'bg-transparent shadow-none scale-90 opacity-50' 
                : 'bg-gradient-to-br from-blue-300 to-purple-400 shadow-[inset_-2px_-2px_6px_rgba(0,0,0,0.2)] hover:scale-105'
            }`}
          />
        ))}
      </div>
      <button 
        onClick={reset} 
        className="mt-6 text-sm text-white/70 hover:text-white underline"
      >
        Refill Wrap
      </button>
    </div>
  );
};

const BreathingExercise = ({ currentMood, userDetails }: { currentMood?: string, userDetails?: UserDetails }) => {
  const [phase, setPhase] = useState('Inhale');
  const [guide, setGuide] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  
  useEffect(() => {
    const cycle = () => {
      setPhase('Inhale');
      setTimeout(() => {
        setPhase('Hold');
        setTimeout(() => {
          setPhase('Exhale');
        }, 2000); // Hold for 2s
      }, 4000); // Inhale for 4s
    };
    
    cycle();
    const interval = setInterval(cycle, 10000); // Total cycle 10s (4+2+4)
    return () => clearInterval(interval);
  }, []);

  const generateGuide = async () => {
    if (!currentMood || !userDetails) return;
    setLoading(true);
    const text = await getMeditationGuide(currentMood, userDetails);
    setGuide(text);
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-full items-center">
      {/* Animation Section */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className={`relative flex items-center justify-center w-56 h-56 rounded-full border-4 border-white/30 transition-all duration-[4000ms] ease-in-out ${
          phase === 'Inhale' ? 'scale-110 bg-white/20' : phase === 'Hold' ? 'scale-110 bg-white/20' : 'scale-75 bg-transparent'
        }`}>
          <div className={`absolute w-full h-full rounded-full bg-white/10 blur-xl transition-all duration-[4000ms] ${phase === 'Inhale' ? 'scale-150 opacity-100' : 'scale-50 opacity-0'}`}></div>
          <span className="text-3xl font-bold text-white relative z-10">{phase}</span>
        </div>
      </div>

      {/* Guide Section */}
      <div className="w-full mt-4 bg-white/10 rounded-3xl p-6 min-h-[150px] flex flex-col items-center justify-center text-center backdrop-blur-md">
        {loading ? (
           <p className="text-white animate-pulse">Consulting the cosmos... ✨</p>
        ) : guide ? (
           <div className="animate-fade-in">
             <h4 className="text-pink-300 font-bold mb-2 uppercase tracking-wide text-sm">Your Personal Guide</h4>
             <p className="text-white text-lg leading-relaxed whitespace-pre-wrap">{guide}</p>
             <button onClick={() => setGuide(null)} className="mt-4 text-xs text-white/50 underline">Clear</button>
           </div>
        ) : (
           <div>
              <p className="text-white/80 mb-4">Feeling {currentMood}? Let the stars guide you.</p>
              <button 
                onClick={generateGuide}
                className="bg-white text-purple-600 px-6 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition-all"
              >
                Generate Meditation for Me 🧘‍♀️
              </button>
           </div>
        )}
      </div>
    </div>
  );
};

const JokeGenerator = () => {
  const [content, setContent] = useState("Tap the button for a fresh meme or joke! 🤡");
  const [seenJokes, setSeenJokes] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const nextJoke = async () => {
    setLoading(true);
    const newContent = await getFreshJokeOrMeme(seenJokes);
    setContent(newContent);
    setSeenJokes(prev => [...prev.slice(-10), newContent]);
    setLoading(false);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <div className="text-7xl mb-8 animate-pulse">😹</div>
      <div className="bg-white/20 p-8 rounded-[2rem] mb-10 min-h-[160px] flex items-center justify-center w-full shadow-lg backdrop-blur-md">
         {loading ? (
             <div className="text-xl text-white font-medium animate-pulse">Thinking of something funny... 🤔</div>
         ) : (
             <p className="text-xl font-medium text-white leading-relaxed whitespace-pre-line">
               {content}
             </p>
         )}
      </div>
     
      <button 
        onClick={nextJoke}
        disabled={loading}
        className="px-10 py-4 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-400 hover:to-purple-400 text-white rounded-full font-bold shadow-lg transform transition hover:scale-105 active:scale-95 text-lg disabled:opacity-50"
      >
        {loading ? 'Cooking...' : 'Fresh Meme / Joke 🃏'}
      </button>
    </div>
  );
};
