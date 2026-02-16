
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen flex items-center overflow-hidden bg-black">
      {/* Background Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=2070" 
          alt="Gym Interior"
          className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="max-w-2xl">
          <h2 className="text-red-600 font-bold tracking-[0.3em] uppercase mb-4 animate-fade-in">
            Premium Fitness Hub
          </h2>
          <h1 className="text-6xl md:text-8xl font-black text-white leading-tight uppercase mb-6 italic tracking-tighter">
            Push Your <br />
            <span className="text-transparent border-t-2 border-b-2 border-red-600" style={{ WebkitTextStroke: '1px white' }}>Limits</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-lg leading-relaxed">
            Welcome to LA FIT Pune. Where state-of-the-art equipment meets elite coaching. Your transformation starts in our world-class arena.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-red-600 hover:bg-white hover:text-black text-white px-10 py-5 text-lg font-black uppercase tracking-widest transition-all transform hover:scale-105">
              Start Your Journey
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-black px-10 py-5 text-lg font-black uppercase tracking-widest transition-all transform hover:scale-105">
              View Schedules
            </button>
          </div>
        </div>
      </div>

      {/* Decorative vertical bar */}
      <div className="absolute bottom-0 right-0 w-32 h-2/3 bg-red-600 hidden lg:block transform skew-x-12 translate-x-16 opacity-80"></div>
    </div>
  );
};

export default Hero;
