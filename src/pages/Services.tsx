import React from 'react';
import { Heart, Shield, Sparkles, Zap, Crown, Camera, Scissors, Stethoscope } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: <Heart className="w-12 h-12" />,
      title: "General Dentistry",
      description: "Comprehensive dental care for the whole family",
      features: [
        "Regular dental checkups and cleanings",
        "Cavity detection and treatment",
        "Fluoride treatments",
        "Dental sealants",
        "Gum disease treatment"
      ],
      color: "bg-red-500"
    },
    {
      icon: <Sparkles className="w-12 h-12" />,
      title: "Cosmetic Dentistry",
      description: "Enhance your smile with aesthetic treatments",
      features: [
        "Teeth whitening procedures",
        "Porcelain veneers",
        "Dental bonding",
        "Smile makeovers",
        "Esthetic fillings"
      ],
      color: "bg-purple-500"
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Orthodontics",
      description: "Straighten your teeth for a perfect smile",
      features: [
        "Traditional metal braces",
        "Clear ceramic braces",
        "Invisalign clear aligners",
        "Retainers and maintenance",
        "Early orthodontic treatment"
      ],
      color: "bg-blue-500"
    },
    {
      icon: <Crown className="w-12 h-12" />,
      title: "Restorative Dentistry",
      description: "Restore function and appearance of damaged teeth",
      features: [
        "Dental crowns and bridges",
        "Dental implants",
        "Dentures (full and partial)",
        "Root canal treatment",
        "Tooth-colored fillings"
      ],
      color: "bg-yellow-500"
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: "Emergency Dental Care",
      description: "Immediate relief for dental emergencies",
      features: [
        "Severe toothache treatment",
        "Broken or chipped tooth repair",
        "Emergency root canal",
        "Lost filling replacement",
        "Dental trauma care"
      ],
      color: "bg-red-500"
    },
    {
      icon: <Camera className="w-12 h-12" />,
      title: "Oral Surgery",
      description: "Advanced surgical procedures",
      features: [
        "Tooth extractions",
        "Wisdom tooth removal",
        "Dental implant placement",
        "Bone grafting",
        "Oral pathology treatment"
      ],
      color: "bg-green-500"
    },
    {
      icon: <Stethoscope className="w-12 h-12" />,
      title: "Preventive Care",
      description: "Prevent dental problems before they start",
      features: [
        "Professional teeth cleaning",
        "Oral cancer screening",
        "Periodontal maintenance",
        "Custom mouthguards",
        "Oral hygiene education"
      ],
      color: "bg-teal-500"
    },
    {
      icon: <Scissors className="w-12 h-12" />,
      title: "Pediatric Dentistry",
      description: "Specialized care for children's dental health",
      features: [
        "Children's dental exams",
        "Fluoride treatments for kids",
        "Dental sealants",
        "Early orthodontic evaluation",
        "Gentle, kid-friendly approach"
      ],
      color: "bg-pink-500"
    }
  ];

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Our Dental Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            From routine cleanings to complex procedures, we offer comprehensive dental care 
            using the latest technology and techniques to keep your smile healthy and beautiful.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">15+</div>
              <div className="text-gray-600">Services Offered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">100%</div>
              <div className="text-gray-600">Satisfaction Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">10+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className="flex items-start space-x-6">
                  <div className={`w-20 h-20 ${service.color} rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                    {service.icon}
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <ul className="space-y-3">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center space-x-3">
                          <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-green-600 text-xs">✓</span>
                          </div>
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Advanced Technology for Better Care
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                We utilize state-of-the-art dental technology to provide more accurate diagnoses, 
                comfortable treatments, and better outcomes for our patients.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 flex-shrink-0">
                    <Camera className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Digital X-Rays</h3>
                    <p className="text-gray-600">Reduced radiation exposure with instant, high-quality images for accurate diagnosis.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 flex-shrink-0">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Advanced Sterilization</h3>
                    <p className="text-gray-600">Hospital-grade sterilization protocols to ensure the highest safety standards.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 flex-shrink-0">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Modern Equipment</h3>
                    <p className="text-gray-600">Latest dental equipment for comfortable, efficient, and precise treatments.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Modern dental equipment"
                className="w-full h-[500px] object-cover rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Smile?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Schedule your appointment today and experience the difference of personalized, 
            professional dental care at DentiStree.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors font-semibold text-lg">
              Book Appointment
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-blue-600 transition-colors font-semibold text-lg">
              Call: 079824 96040
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;