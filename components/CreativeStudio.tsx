
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { generateImage } from '../services/geminiService';

const TRACKS = [
  // Chill / Relaxed
  { title: "Lofi Rain", url: "https://assets.mixkit.co/music/preview/mixkit-driving-ambience-200.mp3", mood: "Chill", artist: "Rainy Vibes" },
  { title: "Summer Breeze", url: "https://assets.mixkit.co/music/preview/mixkit-valley-sunset-127.mp3", mood: "Relaxed", artist: "Sunsets" },
  { title: "Coffee Shop Jazz", url: "https://assets.mixkit.co/music/preview/mixkit-jazz-cafeteria-142.mp3", mood: "Chill", artist: "Cafe Beats" },
  { title: "Sleepy Cat", url: "https://assets.mixkit.co/music/preview/mixkit-sleepy-cat-135.mp3", mood: "Chill", artist: "Purrfect" },
  
  // Happy / Upbeat
  { title: "Upbeat Vibe", url: "https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3", mood: "Happy", artist: "Dance Crew" },
  { title: "Good Vibes Only", url: "https://assets.mixkit.co/music/preview/mixkit-raising-me-higher-34.mp3", mood: "Happy", artist: "Sky High" },
  { title: "Pop Candy", url: "https://assets.mixkit.co/music/preview/mixkit-pop-05-695.mp3", mood: "Happy", artist: "Sugar Rush" },
  
  // Zen / Focus
  { title: "Deep Focus", url: "https://assets.mixkit.co/music/preview/mixkit-dreaming-big-31.mp3", mood: "Zen", artist: "Mindset" },
  { title: "Forest Sounds", url: "https://assets.mixkit.co/music/preview/mixkit-forest-sounds-with-birds-1250.mp3", mood: "Zen", artist: "Nature" },
  { title: "Ambient Space", url: "https://assets.mixkit.co/music/preview/mixkit-stars-148.mp3", mood: "Zen", artist: "Galaxy" },
  
  // Cool / Hype
  { title: "Night Walk", url: "https://assets.mixkit.co/music/preview/mixkit-hip-hop-02-738.mp3", mood: "Cool", artist: "Street Lights" },
  { title: "Cyber City", url: "https://assets.mixkit.co/music/preview/mixkit-cyberpunk-city-life-179.mp3", mood: "Cool", artist: "Neon Future" },
  { title: "Gaming Mode", url: "https://assets.mixkit.co/music/preview/mixkit-cbpd-400.mp3", mood: "Hype", artist: "Level Up" },
  { title: "Trap Beat", url: "https://assets.mixkit.co/music/preview/mixkit-trap-beat-01-200.mp3", mood: "Hype", artist: "Bass Drop" },
  
  // Sad / Emotional
  { title: "Piano Dreams", url: "https://assets.mixkit.co/music/preview/mixkit-hazy-after-hours-132.mp3", mood: "Sad", artist: "Midnight" },
  { title: "Melancholy", url: "https://assets.mixkit.co/music/preview/mixkit-sad-piano-impromptu-366.mp3", mood: "Sad", artist: "Tears" },
  { title: "Slow Drift", url: "https://assets.mixkit.co/music/preview/mixkit-slow-trail-74.mp3", mood: "Sad", artist: "Wanderer" },
];

export const CreativeStudio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'music' | 'art' | 'mandala'>('music');

  return (
    <div className="flex flex-col h-full w-full max-w-4xl mx-auto p-4 animate-fade-in">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-extrabold text-white drop-shadow-md">
          🎨 Creative Studio 🎹
        </h2>
      </div>

      <div className="flex gap-4 justify-center mb-6 overflow-x-auto scrollbar-hide">
         <button 
           onClick={() => setActiveTab('music')}
           className={`px-6 py-2 rounded-full font-bold transition-all whitespace-nowrap ${activeTab === 'music' ? 'bg-white text-indigo-600 shadow-lg scale-105' : 'bg-white/10 text-white'}`}
         >
           🎧 Music
         </button>
         <button 
           onClick={() => setActiveTab('art')}
           className={`px-6 py-2 rounded-full font-bold transition-all whitespace-nowrap ${activeTab === 'art' ? 'bg-white text-pink-600 shadow-lg scale-105' : 'bg-white/10 text-white'}`}
         >
           🖌️ AI Art
         </button>
         <button 
           onClick={() => setActiveTab('mandala')}
           className={`px-6 py-2 rounded-full font-bold transition-all whitespace-nowrap ${activeTab === 'mandala' ? 'bg-white text-teal-600 shadow-lg scale-105' : 'bg-white/10 text-white'}`}
         >
           🏵️ Mandala
         </button>
      </div>

      <div className="flex-1 glass-panel rounded-[2.5rem] p-6 md:p-8 overflow-hidden relative shadow-2xl bg-white/10 backdrop-blur-xl border border-white/40 flex flex-col">
        {activeTab === 'music' && <MusicPlayer />}
        {activeTab === 'art' && <ArtGenerator />}
        {activeTab === 'mandala' && <MandalaMaker />}
      </div>
    </div>
  );
};

const MusicPlayer = () => {
  const [currentTrack, setCurrentTrack] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Chill', 'Happy', 'Zen', 'Cool', 'Hype', 'Sad'];

  const togglePlay = (url: string) => {
    if (currentTrack === url) {
      if (isPlaying) {
        setIsPlaying(false); // Pause
        // In a real app we'd pause the audio element ref
      } else {
        setIsPlaying(true); // Resume
      }
      // For this simple demo, we just toggle null to stop completely or set url to play
      // To keep it simple: clicking active track stops it.
      setCurrentTrack(null);
    } else {
      setCurrentTrack(url);
      setIsPlaying(true);
    }
  };

  const filteredTracks = useMemo(() => {
    return TRACKS.filter(track => {
      const matchesSearch = track.title.toLowerCase().includes(search.toLowerCase()) || track.artist.toLowerCase().includes(search.toLowerCase());
      const matchesFilter = filter === 'All' || track.mood === filter;
      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  return (
    <div className="flex flex-col h-full items-center">
      <h3 className="text-2xl font-bold text-white mb-4">Vibe Tunes 🎵</h3>
      
      {/* Search Bar */}
      <div className="w-full max-w-md mb-4 relative">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search songs or artists..."
          className="w-full bg-black/20 border border-white/30 rounded-full px-5 py-3 text-white placeholder-white/50 outline-none focus:bg-white/10 transition-all pl-12"
        />
        <span className="absolute left-4 top-3 text-white/50">🔍</span>
      </div>

      {/* Categories */}
      <div className="w-full overflow-x-auto scrollbar-hide flex gap-2 mb-6 pb-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${filter === cat ? 'bg-white text-indigo-900' : 'bg-white/10 text-white hover:bg-white/20'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Track List */}
      <div className="w-full space-y-3 overflow-y-auto pr-2 scrollbar-hide pb-28 flex-1">
        {filteredTracks.length > 0 ? (
          filteredTracks.map((track, i) => (
            <div key={i} className={`p-4 rounded-2xl flex items-center justify-between transition-all group ${currentTrack === track.url ? 'bg-white text-gray-900 shadow-xl scale-[1.02]' : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'}`}>
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${currentTrack === track.url ? 'bg-gradient-to-tr from-indigo-500 to-pink-500 text-white animate-spin-slow shadow-lg' : 'bg-white/10'}`}>
                  {currentTrack === track.url ? '🎵' : '💿'}
                </div>
                <div>
                  <h4 className="font-bold text-base md:text-lg">{track.title}</h4>
                  <p className={`text-xs ${currentTrack === track.url ? 'text-gray-600' : 'text-white/60'}`}>{track.artist} • {track.mood}</p>
                </div>
              </div>
              <button 
                onClick={() => togglePlay(track.url)}
                className={`p-3 rounded-full font-bold transition-transform active:scale-95 ${currentTrack === track.url ? 'bg-indigo-100 text-indigo-600' : 'bg-white/20 text-white hover:bg-white/30'}`}
              >
                {currentTrack === track.url ? '⏸️' : '▶️'}
              </button>
            </div>
          ))
        ) : (
          <div className="text-center text-white/50 mt-10">No tracks found matching your vibe. 😶‍🌫️</div>
        )}
      </div>
      
      {/* Hidden Audio Element */}
      {currentTrack && (
        <audio src={currentTrack} autoPlay loop className="hidden" />
      )}
      
      {/* Now Playing Floating Bar */}
      {currentTrack && (
         <div className="absolute bottom-6 left-4 right-4 bg-gray-900/90 backdrop-blur-xl text-white p-4 rounded-3xl flex items-center justify-between animate-slide-up border border-white/20 shadow-2xl z-20">
            <div className="flex items-center gap-3 overflow-hidden">
               <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center animate-pulse">
                  🔊
               </div>
               <div className="min-w-0">
                 <span className="font-bold text-sm block truncate">Now Playing</span>
                 <span className="text-xs text-white/60 truncate block">{TRACKS.find(t => t.url === currentTrack)?.title}</span>
               </div>
            </div>
            <button onClick={() => setCurrentTrack(null)} className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-xs font-bold">Stop</button>
         </div>
      )}
    </div>
  );
};

const ArtGenerator = () => {
  const [prompt, setPrompt] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
    setImage(null);
    try {
      const base64 = await generateImage(prompt);
      setImage(base64);
    } catch (e) {
      alert("Failed to create art. Try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full items-center text-center overflow-y-auto scrollbar-hide">
      <h3 className="text-2xl font-bold text-white mb-2">Dream it. Create it. 🖌️</h3>
      <p className="text-white/70 text-sm mb-6">Describe an aesthetic vibe, and AI will paint it.</p>

      <div className="w-full flex gap-2 mb-6">
        <input 
          type="text" 
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="A cat in space eating pizza..."
          className="flex-1 bg-black/20 border border-white/30 rounded-xl px-4 py-3 text-white placeholder-white/50 outline-none focus:bg-white/10 transition-all"
        />
        <button 
          onClick={handleGenerate}
          disabled={loading || !prompt}
          className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 rounded-xl font-bold shadow-lg disabled:opacity-50"
        >
          {loading ? '...' : 'Go'}
        </button>
      </div>

      <div className="w-full flex-1 min-h-[300px] bg-black/20 rounded-3xl flex items-center justify-center border border-white/10 relative overflow-hidden">
        {loading ? (
           <div className="flex flex-col items-center">
              <div className="w-12 h-12 border-4 border-pink-400 border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-white animate-pulse">Mixing colors...</p>
           </div>
        ) : image ? (
           <img src={image} alt="Generated Art" className="w-full h-full object-contain animate-fade-in" />
        ) : (
           <div className="text-white/30 text-6xl">🖼️</div>
        )}
      </div>
      
      {image && (
        <a href={image} download="real_one_art.png" className="mt-4 text-white/80 hover:text-white underline text-sm">Download Art</a>
      )}
    </div>
  );
};

const MandalaMaker = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [segments, setSegments] = useState(12);
  const [color, setColor] = useState('#ec4899');
  const [brushSize, setBrushSize] = useState(3);
  const lastPos = useRef<{ x: number, y: number } | null>(null);

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current && canvasRef.current) {
        const { width, height } = containerRef.current.getBoundingClientRect();
        canvasRef.current.width = width;
        canvasRef.current.height = height;
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize(); // Initial size
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const getPos = (e: React.MouseEvent | React.TouchEvent) => {
    if (!canvasRef.current) return { x: 0, y: 0 };
    const rect = canvasRef.current.getBoundingClientRect();
    let clientX, clientY;
    
    if ((e as React.TouchEvent).touches) {
      clientX = (e as React.TouchEvent).touches[0].clientX;
      clientY = (e as React.TouchEvent).touches[0].clientY;
    } else {
      clientX = (e as React.MouseEvent).clientX;
      clientY = (e as React.MouseEvent).clientY;
    }
    
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    const { x, y } = getPos(e);
    lastPos.current = { x, y };
    setIsDrawing(true);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    lastPos.current = null;
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || !lastPos.current || !canvasRef.current) return;
    e.preventDefault(); // Prevent scrolling on touch
    
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    const { x, y } = getPos(e);
    const { width, height } = canvasRef.current;
    const centerX = width / 2;
    const centerY = height / 2;

    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = color;

    const angleStep = (Math.PI * 2) / segments;

    for (let i = 0; i < segments; i++) {
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(i * angleStep);
      
      ctx.beginPath();
      ctx.moveTo(lastPos.current.x - centerX, lastPos.current.y - centerY);
      ctx.lineTo(x - centerX, y - centerY);
      ctx.stroke();
      
      // Simple mirroring for better symmetry
      ctx.save();
      ctx.scale(1, -1);
      ctx.beginPath();
      ctx.moveTo(lastPos.current.x - centerX, lastPos.current.y - centerY);
      ctx.lineTo(x - centerX, y - centerY);
      ctx.stroke();
      ctx.restore();

      ctx.restore();
    }

    lastPos.current = { x, y };
  };

  const clearCanvas = () => {
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      ctx?.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
  };

  const downloadMandala = () => {
    if (canvasRef.current) {
      const link = document.createElement('a');
      link.download = 'my-mandala.png';
      link.href = canvasRef.current.toDataURL();
      link.click();
    }
  };

  const colors = ['#ec4899', '#8b5cf6', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#ffffff'];

  return (
    <div className="flex flex-col h-full w-full overflow-hidden">
      <div className="flex justify-between items-center mb-4 text-white">
        <h3 className="text-2xl font-bold">Mandala Maker 🏵️</h3>
        <div className="flex gap-2">
           <button onClick={clearCanvas} className="text-xs bg-red-500/20 hover:bg-red-500/40 px-3 py-1 rounded-full border border-red-500/50">Clear</button>
           <button onClick={downloadMandala} className="text-xs bg-green-500/20 hover:bg-green-500/40 px-3 py-1 rounded-full border border-green-500/50">Save</button>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-4 mb-4 items-center bg-black/20 p-3 rounded-2xl">
         {/* Colors */}
         <div className="flex gap-2">
            {colors.map(c => (
              <button 
                key={c}
                onClick={() => setColor(c)}
                className={`w-6 h-6 rounded-full border-2 border-white/20 transition-transform hover:scale-110 ${color === c ? 'ring-2 ring-white scale-110' : ''}`}
                style={{ backgroundColor: c }}
              />
            ))}
         </div>
         <div className="w-[1px] h-6 bg-white/20 mx-2"></div>
         {/* Segments */}
         <div className="flex items-center gap-2">
            <span className="text-xs text-white/70">Sym:</span>
            {[4, 8, 12, 24].map(s => (
               <button 
                key={s} 
                onClick={() => setSegments(s)}
                className={`text-xs px-2 py-1 rounded-md ${segments === s ? 'bg-white text-black font-bold' : 'bg-white/10 text-white'}`}
               >
                 {s}
               </button>
            ))}
         </div>
         <div className="w-[1px] h-6 bg-white/20 mx-2"></div>
         {/* Brush Size */}
         <div className="flex items-center gap-2">
             <span className="text-xs text-white/70">Size:</span>
             <input 
               type="range" 
               min="1" 
               max="10" 
               value={brushSize} 
               onChange={(e) => setBrushSize(Number(e.target.value))}
               className="w-16 h-1 bg-white/30 rounded-lg appearance-none cursor-pointer"
             />
         </div>
      </div>

      <div ref={containerRef} className="flex-1 bg-black/30 rounded-2xl overflow-hidden cursor-crosshair touch-none shadow-inner border border-white/10 relative">
        <canvas
          ref={canvasRef}
          onMouseDown={startDrawing}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onMouseMove={draw}
          onTouchStart={startDrawing}
          onTouchEnd={stopDrawing}
          onTouchMove={draw}
          className="block w-full h-full"
        />
        {!isDrawing && !lastPos.current && (
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center text-white/20 text-lg font-bold">
            Draw to start...
          </div>
        )}
      </div>
    </div>
  );
};
