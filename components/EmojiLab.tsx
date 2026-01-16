
import React, { useState } from 'react';
import { generateEmojiSuggestion } from '../services/geminiService';
import { SAMPLE_EMOJIS } from '../constants';

const EmojiLab: React.FC = () => {
  const [text, setText] = useState('');
  const [emojis, setEmojis] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!text.trim()) return;
    setLoading(true);
    const res = await generateEmojiSuggestion(text);
    // Extract individual emojis from response
    const emojiArray = res.match(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu) || [];
    setEmojis(emojiArray.slice(0, 8));
    setLoading(false);
  };

  const copyToClipboard = (emoji: string) => {
    navigator.clipboard.writeText(emoji);
    setCopied(emoji);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-right-8 duration-700">
      <div className="text-center space-y-2">
        <h2 className="text-4xl font-black text-slate-800 tracking-tight">Emoji Lab ✨</h2>
        <p className="text-slate-500 font-medium">Create custom emoji sets for your captions.</p>
      </div>

      <div className="bg-white p-8 md:p-12 rounded-[3.5rem] shadow-xl border border-slate-50 space-y-6">
        <div className="space-y-2">
          <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-2">Describe the mood</label>
          <textarea 
            value={text} 
            onChange={e => setText(e.target.value)}
            placeholder="E.g. Traveling to Manali for a snowy vacation"
            className="w-full h-32 p-6 rounded-3xl bg-slate-50 border-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all resize-none outline-none text-slate-800"
          />
        </div>
        <button 
          onClick={handleGenerate} 
          disabled={loading || !text.trim()}
          className="w-full py-5 bg-indigo-600 text-white font-black rounded-2xl shadow-2xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95 disabled:opacity-50"
        >
          {loading ? "Mixing Magic..." : "Generate Magic ✨"}
        </button>
      </div>

      {emojis.length > 0 && (
        <div className="space-y-4">
          <p className="text-center text-xs font-black text-slate-300 uppercase tracking-[0.2em]">Generated Emojis (Click to Copy)</p>
          <div className="flex flex-wrap justify-center gap-6">
            {emojis.map((e, i) => (
              <button 
                key={i} 
                onClick={() => copyToClipboard(e)} 
                className="group relative text-5xl bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all active:scale-90"
              >
                {e}
                {copied === e && (
                  <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1 bg-slate-900 text-white text-[10px] font-bold rounded-lg animate-fade-in-up">
                    Copied!
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="pt-8">
        <p className="text-center text-xs font-black text-slate-300 uppercase tracking-[0.2em] mb-6">Popular Emojis</p>
        <div className="flex flex-wrap gap-3 justify-center">
          {SAMPLE_EMOJIS.map((e, i) => (
            <button 
              key={i} 
              onClick={() => copyToClipboard(e.char)} 
              className="bg-white px-5 py-3 rounded-2xl text-sm font-bold border border-slate-100 hover:bg-indigo-50 hover:border-indigo-100 transition-all flex items-center gap-2 shadow-sm"
            >
              <span className="text-lg">{e.char}</span>
              <span className="text-slate-600">{e.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EmojiLab;
