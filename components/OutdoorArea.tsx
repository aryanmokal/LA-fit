
import React from 'react';
import { Sun, Leaf, Wind } from 'lucide-react';

const OutdoorArea: React.FC = () => {
  return (
    <div className="relative py-24 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16">
        <div className="lg:w-1/2">
          <div className="relative group">
            {/* User provided image for the actual LA FIT outdoor turf area */}
            <img 
              src="https://lh3.googleusercontent.com/yW2hVdHLjPo5yN-n2j_Wdzm8gGx4wgsUZQe-yspQBbT0nFUGFmPINi85kP9f6sv-0s4JKPvan9DuQtMx32-rdrKB47M=w1200-rw" 
              alt="LA FIT Outdoor Turf Workout Area" 
              className="w-full h-[500px] object-cover rounded-none transition-all duration-700 shadow-2xl border-4 border-red-600/20"
            />
            <div className="absolute -bottom-8 -right-8 bg-red-600 p-8 hidden md:block z-10 shadow-2xl">
              <span className="text-white font-black text-5xl italic tracking-tighter">FRESH AIR</span>
            </div>
          </div>
        </div>

        <div className="lg:w-1/2 space-y-8">
          <h3 className="text-red-600 font-bold uppercase tracking-[0.2em]">The Outdoor Zone</h3>
          <h2 className="text-5xl font-black text-white uppercase italic tracking-tighter leading-none">
            Green Grass <br /> 
            <span className="text-red-600">Arena</span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Break free from the traditional gym floor. Our dedicated outdoor green grass turf area is specifically designed for functional movements, high-intensity intervals, and metabolic conditioning in the open air of Bhawani Peth.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-4">
                <Leaf className="text-red-600 w-6 h-6" />
              </div>
              <span className="text-white font-bold text-xs uppercase tracking-widest">Synthetic Turf</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-4">
                <Sun className="text-red-600 w-6 h-6" />
              </div>
              <span className="text-white font-bold text-xs uppercase tracking-widest">Natural Sunlight</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-4">
                <Wind className="text-red-600 w-6 h-6" />
              </div>
              <span className="text-white font-bold text-xs uppercase tracking-widest">Open Air Flow</span>
            </div>
          </div>

          <button className="bg-transparent border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white px-8 py-4 font-black uppercase tracking-widest transition-all mt-6">
            Explore Outdoor Training
          </button>
        </div>
      </div>
    </div>
  );
};

export default OutdoorArea;
