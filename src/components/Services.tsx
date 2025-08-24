import React from 'react';
import { Heart, Shield, Sparkles, Zap, Crown, Camera } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "General Dentistry",
      description: "Comprehensive dental care including cleanings, fillings, and preventive treatments.",
      color: "bg-red-500"
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Cosmetic Dentistry",
      description: "Transform your smile with veneers, whitening, and aesthetic treatments.",
      color: "bg-purple-500"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Orthodontics",
      description: "Straighten your teeth with modern braces and clear aligners.",
      color: "bg-blue-500"
    },
    {
      icon: <Crown className="w-8 h-8" />,
      title: "Restorative Dentistry",
      description: "Crowns, bridges, and implants to restore your oral health.",
      color: "bg-yellow-500"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Emergency Care",
      description: "Immediate relief for dental emergencies and urgent care needs.",
      color: "bg-red-500"
    },
    {
      icon: <Camera className="w-8 h-8" />,
      title: "Oral Surgery",
      description: "Expert surgical procedures including extractions and implants.",
      color: "bg-green-500"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Comprehensive Dental Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From routine cleanings to complex procedures, we offer a complete range of dental services 
            using the latest technology and techniques.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className={`w-16 h-16 ${service.color} rounded-lg flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <div className="bg-blue-50 rounded-2xl p-8 inline-block">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Need a Specific Treatment?
            </h3>
            <p className="text-gray-600 mb-6">
              Our experienced team can handle all your dental needs. Contact us for a consultation.
            </p>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
              Schedule Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;