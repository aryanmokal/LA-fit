
import React from 'react';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-8">
              <div className="bg-red-600 p-2 rounded-sm transform -skew-x-12">
                 <span className="text-white font-black text-2xl italic tracking-tighter">LA</span>
              </div>
              <span className="font-black text-2xl tracking-tighter italic text-white">FIT</span>
            </div>
            <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
              LA FIT Pune is more than just a gym. It's a high-performance training facility dedicated to building better humans through science-based fitness.
            </p>
            <div className="flex space-x-6">
              <Facebook className="text-gray-400 hover:text-red-600 cursor-pointer transition-colors" />
              <Instagram className="text-gray-400 hover:text-red-600 cursor-pointer transition-colors" />
              <Twitter className="text-gray-400 hover:text-red-600 cursor-pointer transition-colors" />
              <Youtube className="text-gray-400 hover:text-red-600 cursor-pointer transition-colors" />
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-black uppercase italic mb-8 tracking-tighter">Quick Links</h4>
            <ul className="space-y-4 text-gray-400 font-bold text-sm uppercase tracking-widest">
              <li><a href="#" className="hover:text-red-600">Membership</a></li>
              <li><a href="#" className="hover:text-red-600">Personal Training</a></li>
              <li><a href="#" className="hover:text-red-600">Class Schedule</a></li>
              <li><a href="#" className="hover:text-red-600">Outdoor Zone</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-black uppercase italic mb-8 tracking-tighter">Legal</h4>
            <ul className="space-y-4 text-gray-400 font-bold text-sm uppercase tracking-widest">
              <li><a href="#" className="hover:text-red-600">Terms of Use</a></li>
              <li><a href="#" className="hover:text-red-600">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-red-600">Waiver</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 text-center">
          <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">
            © 2024 LA FIT Pune. Designed for Excellence.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
