
import React, { useState, useEffect, useRef } from 'react';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { getRealtimeGossip } from '../services/geminiService';

interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  isMe: boolean;
}

export const GossipRoom: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [seenTopics, setSeenTopics] = useState<string[]>([]);
  
  // Simulated Graph Data
  const [data, setData] = useState<{time: string, intensity: number}[]>([]);

  useEffect(() => {
    // Initial welcome
    setMessages([{ id: '0', sender: 'System', text: 'Welcome to the Gossip Room! Connect anonymously with others. 🤫', isMe: false }]);
    
    // Simulate initial data
    const initialData = Array(10).fill(0).map((_, i) => ({
      time: i.toString(),
      intensity: 30 + Math.random() * 40
    }));
    setData(initialData);

    // Initial fetch
    fetchNewGossip();

    // Loop for fresh gossip
    const interval = setInterval(() => {
      // 50% chance to fetch new gossip every cycle
      if (Math.random() > 0.5) {
        fetchNewGossip();
      }
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const fetchNewGossip = async () => {
    const randomId = Math.floor(1000 + Math.random() * 9000);
    // Use AI to get fresh tea
    const newTopic = await getRealtimeGossip(seenTopics);
    
    setSeenTopics(prev => [...prev.slice(-10), newTopic]); // Keep history manageable

    const newMsg: ChatMessage = {
      id: Date.now().toString() + Math.random(),
      sender: `Stranger #${randomId}`,
      text: newTopic,
      isMe: false
    };

    setMessages(prev => {
        const updated = [...prev.slice(-30), newMsg]; // Keep last 30 messages
        return updated;
    });

    // Update graph
    setData(prev => {
      const newData = [...prev.slice(1), { time: Date.now().toString(), intensity: Math.min(100, Math.max(10, prev[prev.length-1].intensity + (Math.random() - 0.5) * 40)) }];
      return newData;
    });
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'You',
      text: input,
      isMe: true
    };
    setMessages(prev => [...prev, newMsg]);
    setInput('');
    setSeenTopics(prev => [...prev, input]); // Add user input to seen topics logic
    
    // Spike graph on user activity
    setData(prev => {
      const newData = [...prev.slice(1), { time: Date.now().toString(), intensity: 90 + Math.random() * 10 }];
      return newData;
    });
  };

  return (
    <div className="flex flex-col h-full w-full max-w-4xl mx-auto p-4 animate-fade-in relative">
      <div className="absolute top-0 right-4 bg-red-500/80 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse z-10">
        LIVE 🔴
      </div>

      <div className="flex-1 glass-panel rounded-[2.5rem] p-6 flex flex-col overflow-hidden bg-white/10 backdrop-blur-xl border border-white/40 shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-2 text-center drop-shadow-md">🤫 The Gossip Room</h2>
        <p className="text-white/70 text-center text-sm mb-4">Anonymous Chat • AI-Driven Tea • No Names</p>

        {/* Live Graph Section */}
        <div className="h-24 w-full mb-4 bg-black/20 rounded-2xl overflow-hidden border border-white/10 relative">
          <div className="absolute top-2 left-3 text-[10px] text-white/50 uppercase font-bold tracking-wider">Vibe Intensity</div>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="gossipGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ec4899" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <YAxis hide domain={[0, 100]} />
              <Area type="monotone" dataKey="intensity" stroke="#ec4899" strokeWidth={2} fillOpacity={1} fill="url(#gossipGradient)" isAnimationActive={true} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-hide mb-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex flex-col ${msg.isMe ? 'items-end' : 'items-start'} animate-fade-in`}>
              <div className={`text-[10px] text-white/60 mb-1 ${msg.isMe ? 'mr-2' : 'ml-2'}`}>
                {msg.sender}
              </div>
              <div className={`px-4 py-3 rounded-2xl max-w-[85%] text-sm shadow-md ${
                msg.isMe 
                  ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-tr-none' 
                  : 'bg-white/20 text-white rounded-tl-none border border-white/20 backdrop-blur-sm'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Spill the tea... ☕"
            className="flex-1 bg-black/20 border border-white/30 rounded-full px-5 py-3 text-white placeholder-white/50 outline-none focus:bg-white/10 transition-all shadow-inner"
          />
          <button 
            onClick={handleSend}
            className="bg-white text-pink-600 p-3 rounded-full font-bold hover:scale-105 transition-transform shadow-lg"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};
