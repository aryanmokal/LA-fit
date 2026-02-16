
import React from 'react';
import { Instagram, Twitter, Linkedin } from 'lucide-react';

const Trainers: React.FC = () => {
  const trainers = [
    {
      name: "Marcus Vane",
      role: "Elite Strength Coach",
      image: "https://images.unsplash.com/photo-1567013127542-490d757e51fe?auto=format&fit=crop&q=80&w=800",
      bio: "12 years experience in professional bodybuilding and strength conditioning."
    },
    {
      name: "Sasha Knight",
      role: "HIIT Specialist",
      image: "https://images.unsplash.com/photo-1548690312-e3b507d17a12?auto=format&fit=crop&q=80&w=800",
      bio: "Master trainer specializing in metabolic conditioning and fat loss."
    },
    {
      name: "David Chen",
      role: "Functional Mobility",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800",
      bio: "Focuses on injury prevention, rehab, and multi-planar functional power."
    }
  ];

  return (
    <div className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h3 className="text-red-600 font-bold uppercase tracking-[0.2em] mb-2">Our Experts</h3>
          <h2 className="text-5xl font-black text-black uppercase tracking-tighter italic">
            Specialized <span className="text-red-600">Trainers</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {trainers.map((trainer, index) => (
            <div key={index} className="group bg-white overflow-hidden shadow-xl hover:shadow-2xl transition-all">
              <div className="h-[450px] overflow-hidden relative">
                <img 
                  src={trainer.image} 
                  alt={trainer.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6">
                  <Instagram className="text-white hover:text-red-600 cursor-pointer" />
                  <Twitter className="text-white hover:text-red-600 cursor-pointer" />
                  <Linkedin className="text-white hover:text-red-600 cursor-pointer" />
                </div>
              </div>
              <div className="p-8 text-center">
                <h4 className="text-2xl font-black uppercase tracking-tighter mb-1">{trainer.name}</h4>
                <p className="text-red-600 font-bold text-sm uppercase mb-4">{trainer.role}</p>
                <p className="text-gray-500 italic">"{trainer.bio}"</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Trainers;
