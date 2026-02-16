
import React, { useState } from 'react';
import { Sparkles, Loader2, BrainCircuit } from 'lucide-react';
import { getWorkoutAdvice } from '../services/geminiService';

const AIConsultant: React.FC = () => {
  const [goal, setGoal] = useState('');
  const [level, setLevel] = useState('Intermediate');
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!goal) return;
    
    setLoading(true);
    const result = await getWorkoutAdvice(goal, level);
    setAdvice(result);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className="bg-black text-white p-10 md:p-16 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-red-600/20 blur-3xl rounded-full"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <BrainCircuit className="text-red-600 w-10 h-10" />
            <h2 className="text-3xl font-black uppercase italic tracking-tighter">AI Fitness <span className="text-red-600">Architect</span></h2>
          </div>
          
          <p className="text-gray-400 mb-8 max-w-lg">
            Let our Gemini-powered AI architect design your next session based on your specific goals and current fitness level.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-gray-500 mb-2">My Goal Is To...</label>
                <input 
                  type="text"
                  placeholder="e.g., Build explosive leg power"
                  className="w-full bg-white/5 border border-white/20 p-4 text-white focus:outline-none focus:border-red-600 transition-colors"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-gray-500 mb-2">Experience Level</label>
                <select 
                  className="w-full bg-white/5 border border-white/20 p-4 text-white focus:outline-none focus:border-red-600 transition-colors appearance-none"
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                >
                  <option className="bg-black">Beginner</option>
                  <option className="bg-black">Intermediate</option>
                  <option className="bg-black">Advanced / Athlete</option>
                </select>
              </div>
            </div>
            
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 py-4 font-black uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
              {loading ? "Architecting..." : "Generate Session Plan"}
            </button>
          </form>

          {advice && (
            <div className="mt-12 bg-white/10 p-8 border-l-4 border-red-600 animate-in fade-in slide-in-from-bottom duration-500">
              <h3 className="text-2xl font-black uppercase italic mb-2 text-red-600">{advice.sessionType}</h3>
              <p className="text-gray-300 italic mb-6">"{advice.motivation}"</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-red-600 mb-4">Recommended Drills</h4>
                  <ul className="space-y-3">
                    {advice.exercises.map((ex: string, i: number) => (
                      <li key={i} className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-red-600 flex items-center justify-center text-[10px] font-bold">{i+1}</span>
                        <span className="text-sm font-bold uppercase">{ex}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-red-600 mb-4">Why This Works</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">{advice.reasoning}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIConsultant;
