
import React from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2">
            <h3 className="text-red-600 font-bold uppercase tracking-[0.2em] mb-4">Get In Touch</h3>
            <h2 className="text-5xl font-black text-black uppercase tracking-tighter mb-8 italic leading-none">
              Start Your <span className="text-red-600">Legacy</span> Today
            </h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gray-100"><MapPin className="text-red-600" /></div>
                <div>
                  <p className="font-black uppercase text-sm tracking-widest">Location</p>
                  <p className="text-gray-600">Near Jain Mandir, Above Kothari Trader, Bhawani Peth, Pune, Maharashtra 411042</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gray-100"><Phone className="text-red-600" /></div>
                <div>
                  <p className="font-black uppercase text-sm tracking-widest">Call Us</p>
                  <p className="text-gray-600">+91 20 2634 3210</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gray-100"><Clock className="text-red-600" /></div>
                <div>
                  <p className="font-black uppercase text-sm tracking-widest">Open Hours</p>
                  <p className="text-gray-600">Mon - Sat: 5:30 AM - 10:30 PM<br />Sun: 7:00 AM - 12:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 bg-gray-50 p-10 shadow-sm">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" placeholder="FULL NAME" className="w-full bg-white p-4 border border-gray-200 focus:border-red-600 outline-none font-bold text-sm uppercase" />
                <input type="email" placeholder="EMAIL ADDRESS" className="w-full bg-white p-4 border border-gray-200 focus:border-red-600 outline-none font-bold text-sm uppercase" />
              </div>
              <input type="text" placeholder="PHONE NUMBER" className="w-full bg-white p-4 border border-gray-200 focus:border-red-600 outline-none font-bold text-sm uppercase" />
              <textarea placeholder="HOW CAN WE HELP YOU?" rows={4} className="w-full bg-white p-4 border border-gray-200 focus:border-red-600 outline-none font-bold text-sm uppercase"></textarea>
              <button className="w-full bg-black text-white py-5 font-black uppercase tracking-widest hover:bg-red-600 transition-all">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
