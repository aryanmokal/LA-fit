
import React from 'react';
import { Settings, ShieldCheck, Activity, Zap } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: <Settings className="w-10 h-10 text-red-600" />,
      title: "Precision Maintenance",
      description: "Every single piece of equipment is inspected daily and serviced monthly to ensure peak performance and safety."
    },
    {
      icon: <ShieldCheck className="w-10 h-10 text-red-600" />,
      title: "Elite Safety Standards",
      description: "Our facility follows international hygiene and safety protocols. We prioritize your health above all else."
    },
    {
      icon: <Zap className="w-10 h-10 text-red-600" />,
      title: "Top-Tier Gear",
      description: "From Rogue weights to Hammer Strength machines, we provide the tools the pros use."
    },
    {
      icon: <Activity className="w-10 h-10 text-red-600" />,
      title: "Data-Driven Progress",
      description: "Smart equipment integration allows you to track every rep and calorie burned across our digital ecosystem."
    }
  ];

  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h3 className="text-red-600 font-bold uppercase tracking-[0.2em] mb-2">Our Standard</h3>
          <h2 className="text-4xl md:text-5xl font-black text-black uppercase tracking-tighter">
            Zero Compromise <span className="text-red-600">Quality</span>
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, index) => (
            <div key={index} className="group p-8 border border-gray-100 hover:border-red-600 transition-all duration-300 transform hover:-translate-y-2">
              <div className="mb-6 group-hover:scale-110 transition-transform">{feature.icon}</div>
              <h4 className="text-xl font-bold mb-4 uppercase tracking-tight">{feature.title}</h4>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
