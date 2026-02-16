
import React from 'react';
import { ChevronRight } from 'lucide-react';

const TrainingSessions: React.FC = () => {
  const sessions = [
    {
      title: "Leg Day Domination",
      focus: "Quadriceps, Hamstrings, Glutes",
      image: "https://images.unsplash.com/photo-1434682881908-b43d0467b798?auto=format&fit=crop&q=80&w=800",
      description: "Targeted lower body power focused on explosive movements and muscle hypertrophy."
    },
    {
      title: "Upper Body Blitz",
      focus: "Chest, Back, Shoulders",
      image: "https://images.unsplash.com/photo-1581009146145-b5ef03a7403f?auto=format&fit=crop&q=80&w=800",
      description: "Architecting a powerful V-taper through high-volume vertical and horizontal pushes/pulls."
    },
    {
      title: "Core & Stability",
      focus: "Abs, Obliques, Lower Back",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=800",
      description: "Functional core strength that translates to both aesthetic results and daily athletic performance."
    },
    {
      title: "Full Body Tactical",
      focus: "Compound Movements",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800",
      description: "Metabolic conditioning combined with heavy compound lifts for total physical dominance."
    }
  ];

  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h3 className="text-red-600 font-bold uppercase tracking-[0.2em] mb-2">Our Programs</h3>
            <h2 className="text-5xl font-black text-black uppercase tracking-tighter italic">
              Specialized <span className="text-red-600 underline decoration-black decoration-4 underline-offset-8">Sessions</span>
            </h2>
          </div>
          <p className="max-w-md text-gray-500 font-medium">
            Meticulously planned workouts targeting every muscle group with precision. Led by specialists who understand anatomy and performance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {sessions.map((session, index) => (
            <div key={index} className="group relative h-96 overflow-hidden bg-black">
              <img 
                src={session.image} 
                alt={session.title}
                className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 p-10 flex flex-col justify-end">
                <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                  <h4 className="text-white text-3xl font-black uppercase mb-2 italic">{session.title}</h4>
                  <p className="text-red-600 font-bold uppercase text-sm mb-4 tracking-widest">{session.focus}</p>
                  <p className="text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mb-6">
                    {session.description}
                  </p>
                  <button className="flex items-center text-white font-bold uppercase tracking-widest group/btn">
                    Learn More <ChevronRight className="ml-2 group-hover/btn:translate-x-2 transition-transform" />
                  </button>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-12 h-12 bg-red-600 flex items-center justify-center font-black text-white italic">
                {String(index + 1).padStart(2, '0')}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrainingSessions;
