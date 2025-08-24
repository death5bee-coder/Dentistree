import React from 'react';
import { Phone, Mail, MapPin, Clock, Instagram, Youtube, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  const phoneNumber = '07982496040';
  const email = 'dentistree11@gmail.com';
  const address = 'Shop no. 7, Near Vanshika Garden, Shukar Bazaar road, Nagar Market, Jaitpur Rd, Badarpur, Delhi 110044';

  const handleInstagram = () => {
    window.open('https://www.instagram.com/dentistree11/?hl=en', '_blank');
  };

  const handleYoutube = () => {
    window.open('https://youtube.com/channel/UCvCiwTWRRONaLXMLfh_oRtg', '_blank');
  };

  const handleCall = () => {
    window.open(`tel:${phoneNumber}`, '_self');
  };

  const handleEmail = () => {
    window.open(`mailto:${email}`, '_self');
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Clinic Info */}
          <div className="col-span-1 lg:col-span-2">
            <div className="mb-6">
              <h3 className="text-3xl font-bold text-blue-400 mb-2">DentiStree</h3>
              <p className="text-gray-400 mb-1">Dental Clinic</p>
              <p className="text-gray-400">Dr. Simran Chopra</p>
            </div>
            
            <p className="text-gray-300 leading-relaxed mb-6">
              Your trusted dental care provider in New Delhi. We offer comprehensive dental services 
              with the latest technology and a compassionate approach to ensure your comfort and satisfaction.
            </p>
            
            <div className="flex space-x-4">
              <button
                onClick={handleInstagram}
                className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
              >
                <Instagram className="w-5 h-5" />
              </button>
              <button
                onClick={handleYoutube}
                className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
              >
                <Youtube className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-blue-400">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <button
                    onClick={handleCall}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {phoneNumber}
                  </button>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <button
                    onClick={handleEmail}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {email}
                  </button>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300 leading-relaxed">
                    {address}
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Working Hours */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-blue-400">Working Hours</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-blue-400" />
                <span className="text-gray-300 text-sm">Monday - Saturday</span>
              </div>
              <p className="text-gray-300 ml-6">10:00 AM - 8:00 PM</p>
              
              <div className="flex items-center space-x-2 mt-4">
                <Clock className="w-4 h-4 text-red-400" />
                <span className="text-red-400 text-sm">Sunday</span>
              </div>
              <p className="text-gray-300 ml-6">Closed</p>
              
              <p className="text-xs text-gray-400 mt-4">
                Emergency appointments available by phone
              </p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <div className="text-gray-400 text-sm">
              <p>&copy; 2024 DentiStree Dental Clinic. All rights reserved.</p>
              <p className="mt-1">Dr. Simran Chopra - Licensed Dental Surgeon</p>
            </div>
            
            <div className="text-right">
              <div className="flex items-center justify-start md:justify-end space-x-2 text-gray-400 text-sm">
                <span>Made with</span>
                <Heart className="w-4 h-4 text-red-500 fill-current" />
                <span>for better smiles</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;