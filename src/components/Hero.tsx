import React from 'react';
import { Star, Phone, MessageSquare, Download } from 'lucide-react';

interface HeroProps {
  onShowLeadMagnet: () => void;
}

const Hero: React.FC<HeroProps> = ({ onShowLeadMagnet }) => {
  const phoneNumber = '07982496040';
  const whatsappNumber = '917982496040';

  const handleCall = () => {
    window.open(`tel:${phoneNumber}`, '_self');
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${whatsappNumber}?text=Hi! I would like to book an appointment with Dr. Simran Chopra.`, '_blank');
  };

  return (
    <section className="relative bg-gradient-to-br from-blue-50 to-white py-20 overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="w-full h-full bg-gradient-to-br from-blue-100/20 to-transparent"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start mb-4">
              <div className="flex items-center text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-current" />
                ))}
              </div>
              <span className="ml-2 text-gray-700 font-medium">5.0 (112 reviews)</span>
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Your Smile is Our
              <span className="text-blue-600 block">Priority</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Experience exceptional dental care with <strong>Dr. Simran Chopra</strong> at DentiStree. 
              From routine cleanings to advanced treatments, we provide personalized, gentle care in a comfortable environment.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <button
                onClick={handleCall}
                className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-all duration-300 flex items-center justify-center space-x-2 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Phone size={20} />
                <span>Book Appointment</span>
              </button>
              
              <button
                onClick={handleWhatsApp}
                className="bg-green-500 text-white px-8 py-4 rounded-lg hover:bg-green-600 transition-all duration-300 flex items-center justify-center space-x-2 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <MessageSquare size={20} />
                <span>WhatsApp Us</span>
              </button>
            </div>

            <button
              onClick={onShowLeadMagnet}
              className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold transition-colors"
            >
              <Download size={20} className="mr-2" />
              Download Free Dental Care Guide
            </button>
            
            <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">10+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">1000+</div>
                <div className="text-gray-600">Happy Patients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">5.0</div>
                <div className="text-gray-600">Google Rating</div>
              </div>
            </div>
          </div>
          
          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://media.licdn.com/dms/image/v2/D5603AQGgyEkzEfODQg/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1722489911345?e=1758758400&v=beta&t=YlJLAKl0auiHx0sS5NQVGBQTmeu8hmS7Xt95th9I7Rk"
                alt="Dr. Simran Chopra - Professional Dentist"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent"></div>
            </div>
            
            {/* Floating Cards */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-6 shadow-xl border">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 text-xl">✓</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Expert Care</div>
                  <div className="text-gray-600 text-sm">Latest Technology</div>
                </div>
              </div>
            </div>
            
            <div className="absolute -top-6 -right-6 bg-white rounded-xl p-6 shadow-xl border">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 text-xl">🦷</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Pain-Free</div>
                  <div className="text-gray-600 text-sm">Gentle Treatment</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;