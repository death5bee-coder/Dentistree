import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageSquare, Navigation } from 'lucide-react';

const ContactInfo: React.FC = () => {
  const phoneNumber = '07982496040';
  const whatsappNumber = '917982496040';
  const email = 'dentistree11@gmail.com';
  const address = 'Shop no. 7, Near Vanshika Garden, Shukar Bazaar road, Nagar Market, Jaitpur Rd, Badarpur, Delhi 110044';

  const handleCall = () => {
    window.open(`tel:${phoneNumber}`, '_self');
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${whatsappNumber}?text=Hi! I would like to book an appointment with Dr. Simran Chopra.`, '_blank');
  };

  const handleEmail = () => {
    window.open(`mailto:${email}`, '_self');
  };

  const handleDirections = () => {
    window.open(`https://maps.google.com/?q=${encodeURIComponent(address)}`, '_blank');
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Visit Our Clinic
          </h2>
          <p className="text-xl text-gray-600">
            Conveniently located in Badarpur, New Delhi. Easy to find and accessible by all modes of transport.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">Address</h4>
                    <p className="text-gray-600 leading-relaxed">
                      {address}
                    </p>
                    <button
                      onClick={handleDirections}
                      className="mt-2 text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-1"
                    >
                      <Navigation className="w-4 h-4" />
                      <span>Get Directions</span>
                    </button>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">Phone</h4>
                    <p className="text-gray-600">{phoneNumber}</p>
                    <button
                      onClick={handleCall}
                      className="mt-2 text-green-600 hover:text-green-700 font-medium"
                    >
                      Call Now
                    </button>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center text-red-600">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">Email</h4>
                    <p className="text-gray-600">{email}</p>
                    <button
                      onClick={handleEmail}
                      className="mt-2 text-red-600 hover:text-red-700 font-medium"
                    >
                      Send Email
                    </button>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center text-yellow-600">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">Working Hours</h4>
                    <div className="space-y-1 text-gray-600">
                      <p>Monday - Saturday: 10:00 AM - 8:00 PM</p>
                      <p>Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Quick Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={handleWhatsApp}
                className="bg-green-500 text-white p-6 rounded-xl hover:bg-green-600 transition-all duration-300 flex items-center justify-center space-x-3 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <MessageSquare className="w-6 h-6" />
                <span className="font-semibold">WhatsApp Us</span>
              </button>
              
              <button
                onClick={handleCall}
                className="bg-blue-600 text-white p-6 rounded-xl hover:bg-blue-700 transition-all duration-300 flex items-center justify-center space-x-3 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Phone className="w-6 h-6" />
                <span className="font-semibold">Call Now</span>
              </button>
            </div>
          </div>
          
          {/* Map/Image */}
          <div className="relative">
            <div className="bg-white rounded-xl overflow-hidden shadow-lg h-full min-h-[500px]">
              <img
                src="https://images.pexels.com/photos/5733373/pexels-photo-5733373.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Modern dental clinic interior"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-blue-600/90 flex items-center justify-center">
                <div className="text-center text-white p-8">
                  <h3 className="text-3xl font-bold mb-4">State-of-the-Art Facility</h3>
                  <p className="text-xl mb-6">
                    Our modern clinic is equipped with the latest dental technology to provide you with the best care possible.
                  </p>
                  <button
                    onClick={handleDirections}
                    className="bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors font-semibold flex items-center space-x-2 mx-auto"
                  >
                    <Navigation className="w-5 h-5" />
                    <span>Get Directions</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;