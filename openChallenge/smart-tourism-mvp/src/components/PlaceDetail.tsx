import React, { useState, useRef, useEffect } from 'react';
import { Place, UserProfile } from '../types';
import { ArrowLeft, MessageSquare, Mic, Play, Square, Loader2, Image as ImageIcon, Volume2 } from 'lucide-react';
import { askGuide, generateTTS } from '../services/ai';
import ARView from './ARView';

interface Props {
  place: Place;
  profile: UserProfile | null;
  onBack: () => void;
}

interface ChatMessage {
  q: string;
  a: string;
}

export default function PlaceDetail({ place, profile, onBack }: Props) {
  const [question, setQuestion] = useState('');
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [ttsLoading, setTtsLoading] = useState<number | null>(null);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const [showAR, setShowAR] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    
    setLoading(true);
    const currentQ = question;
    setQuestion('');
    
    try {
      const answer = await askGuide(place.name, currentQ, profile);
      setChatHistory(prev => [...prev, { q: currentQ, a: answer }]);
    } catch (error) {
      console.error(error);
      alert('Failed to get answer');
    } finally {
      setLoading(false);
    }
  };

  const handleListen = async (text: string, index: number) => {
    if (playingIndex === index) {
      audioRef.current?.pause();
      setPlayingIndex(null);
      return;
    }

    setTtsLoading(index);
    try {
      const audioUrl = await generateTTS(text);
      if (audioUrl) {
        if (audioRef.current) {
          audioRef.current.src = audioUrl;
          audioRef.current.play();
          setPlayingIndex(index);
          audioRef.current.onended = () => setPlayingIndex(null);
        }
      } else {
        alert('Failed to generate audio');
      }
    } catch (error) {
      console.error(error);
      alert('Error playing audio');
    } finally {
      setTtsLoading(null);
    }
  };

  if (showAR) {
    return <ARView place={place} onClose={() => setShowAR(false)} />;
  }

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen flex flex-col">
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-zinc-100 px-4 py-3 flex items-center">
        <button onClick={onBack} className="p-2 -ml-2 text-zinc-600 hover:bg-zinc-100 rounded-full transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h2 className="text-lg font-semibold text-zinc-900 ml-2 truncate">{place.name}</h2>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        <div className="relative h-64 w-full">
          <img src={place.imageUrl} alt={place.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <h1 className="absolute bottom-4 left-4 right-4 text-2xl font-bold text-white leading-tight">
            {place.name}
          </h1>
        </div>

        <div className="p-6">
          <p className="text-zinc-600 leading-relaxed mb-6">{place.description}</p>
          
          <button 
            onClick={() => setShowAR(true)}
            className="w-full py-3 px-4 bg-zinc-900 hover:bg-zinc-800 text-white font-medium rounded-xl transition-colors flex items-center justify-center mb-8 shadow-md"
          >
            <ImageIcon className="w-5 h-5 mr-2" />
            Launch AR Experience
          </button>

          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-zinc-900 flex items-center">
              <MessageSquare className="w-5 h-5 mr-2 text-indigo-500" />
              Ask the AI Guide
            </h3>
            
            {chatHistory.length === 0 ? (
              <div className="bg-zinc-50 rounded-xl p-4 text-center text-sm text-zinc-500 border border-zinc-100">
                Ask me anything about the history, culture, or tips for visiting {place.name}!
              </div>
            ) : (
              <div className="space-y-4">
                {chatHistory.map((chat, i) => (
                  <div key={i} className="space-y-3">
                    <div className="flex justify-end">
                      <div className="bg-indigo-600 text-white px-4 py-2 rounded-2xl rounded-tr-sm max-w-[85%] text-sm shadow-sm">
                        {chat.q}
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <div className="bg-zinc-100 text-zinc-800 px-4 py-3 rounded-2xl rounded-tl-sm max-w-[90%] text-sm shadow-sm relative group">
                        <p className="leading-relaxed pr-8">{chat.a}</p>
                        <button 
                          onClick={() => handleListen(chat.a, i)}
                          disabled={ttsLoading === i}
                          className={`absolute bottom-2 right-2 p-1.5 rounded-full shadow-sm transition-colors disabled:opacity-50 ${
                            playingIndex === i 
                              ? 'bg-indigo-600 text-white hover:bg-indigo-700' 
                              : 'bg-white text-indigo-600 hover:bg-indigo-50'
                          }`}
                          title="Listen to response"
                        >
                          {ttsLoading === i ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : playingIndex === i ? (
                            <Volume2 className="w-4 h-4 animate-pulse" />
                          ) : (
                            <Play className="w-4 h-4 fill-current ml-0.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-zinc-200 p-4">
        <form onSubmit={handleAsk} className="flex items-center gap-2">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask a question..."
            disabled={loading}
            className="flex-1 px-4 py-3 bg-zinc-100 border-transparent focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 rounded-full text-sm outline-none transition-all disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={loading || !question.trim()}
            className="p-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:hover:bg-indigo-600 shadow-sm"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <MessageSquare className="w-5 h-5" />}
          </button>
        </form>
      </div>
      
      <audio ref={audioRef} className="hidden" />
    </div>
  );
}
