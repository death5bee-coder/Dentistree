import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageSquare, Navigation, Instagram, Youtube } from 'lucide-react';

const Contact: React.FC = () => {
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

  const handleInstagram = () => {
    window.open('https://www.instagram.com/dentistree11/?hl=en', '_blank');
  };

  const handleYoutube = () => {
    window.open('https://youtube.com/channel/UCvCiwTWRRONaLXMLfh_oRtg', '_blank');
  };

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Get In Touch
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            We're here to help you achieve your perfect smile. Reach out to us for appointments, 
            consultations, or any questions about our dental services.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Location */}
            <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-6">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Visit Our Clinic</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {address}
              </p>
              <button
                onClick={handleDirections}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center space-x-2 mx-auto"
              >
                <Navigation className="w-5 h-5" />
                <span>Get Directions</span>
              </button>
            </div>

            {/* Phone */}
            <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto mb-6">
                <Phone className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Call Us</h3>
              <p className="text-gray-600 mb-2">Phone Number</p>
              <p className="text-xl font-semibold text-gray-900 mb-6">{phoneNumber}</p>
              <div className="space-y-3">
                <button
                  onClick={handleCall}
                  className="w-full bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
                >
                  Call Now
                </button>
                <button
                  onClick={handleWhatsApp}
                  className="w-full bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors font-semibold flex items-center justify-center space-x-2"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-red-600 mx-auto mb-6">
                <Mail className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Email Us</h3>
              <p className="text-gray-600 mb-2">Send us a message</p>
              <p className="text-lg font-semibold text-gray-900 mb-6">{email}</p>
              <button
                onClick={handleEmail}
                className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors font-semibold"
              >
                Send Email
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Working Hours */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 mx-auto mb-4">
                <Clock className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Working Hours</h2>
              <p className="text-gray-600">We're open Monday through Saturday to serve you</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="font-semibold text-gray-900">Monday</span>
                  <span className="text-gray-600">10:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="font-semibold text-gray-900">Tuesday</span>
                  <span className="text-gray-600">10:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="font-semibold text-gray-900">Wednesday</span>
                  <span className="text-gray-600">10:00 AM - 8:00 PM</span>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="font-semibold text-gray-900">Thursday</span>
                  <span className="text-gray-600">10:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="font-semibold text-gray-900">Friday</span>
                  <span className="text-gray-600">10:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="font-semibold text-gray-900">Saturday</span>
                  <span className="text-gray-600">10:00 AM - 8:00 PM</span>
                </div>
              </div>
            </div>
            
            <div className="text-center mt-8 p-4 bg-red-50 rounded-lg">
              <p className="text-red-600 font-semibold">Sunday: Closed</p>
              <p className="text-sm text-gray-600 mt-1">Emergency appointments available by phone</p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media & Map */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Social Media */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Follow Us on Social Media
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Stay connected with us for dental care tips, clinic updates, and more!
              </p>
              
              <div className="space-y-4">
                <button
                  onClick={handleInstagram}
                  className="flex items-center space-x-4 w-full p-4 border border-gray-200 rounded-lg hover:shadow-lg transition-all duration-300 hover:border-pink-300"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white">
                    <Instagram className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">Instagram</div>
                    <div className="text-gray-600">@dentistree11</div>
                  </div>
                </button>
                
                <button
                  onClick={handleYoutube}
                  className="flex items-center space-x-4 w-full p-4 border border-gray-200 rounded-lg hover:shadow-lg transition-all duration-300 hover:border-red-300"
                >
                  <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center text-white">
                    <Youtube className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">YouTube</div>
                    <div className="text-gray-600">DentiStree Channel</div>
                  </div>
                </button>
              </div>
              
              <div className="mt-8 p-6 bg-blue-50 rounded-xl">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Book Online</h3>
                <p className="text-gray-600 mb-4">
                  You can also book appointments through eka.care platform
                </p>
                <button className="text-blue-600 hover:text-blue-700 font-semibold">
                  Visit eka.care →
                </button>
              </div>
            </div>
            
            {/* Map Placeholder */}
            <div className="relative">
              <div className="bg-gray-200 rounded-2xl h-[500px] flex items-center justify-center overflow-hidden relative">
                <img
                  src="https://images.pexels.com/photos/4491461/pexels-photo-4491461.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="DentiStree clinic location"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-blue-600/80 flex items-center justify-center">
                  <div className="text-center text-white p-8">
                    <MapPin className="w-16 h-16 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold mb-2">Find Us Here</h3>
                    <p className="text-blue-100 mb-6">
                      Located in the heart of Badarpur, New Delhi
                    </p>
                    <button
                      onClick={handleDirections}
                      className="bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors font-semibold flex items-center space-x-2 mx-auto"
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

      {/* Emergency Contact */}
      <section className="py-16 bg-red-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Dental Emergency?
          </h2>
          <p className="text-xl text-red-100 mb-8">
            Don't wait! Contact us immediately for urgent dental care.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleCall}
              className="bg-white text-red-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors font-semibold text-lg flex items-center justify-center space-x-2"
            >
              <Phone className="w-6 h-6" />
              <span>Call: {phoneNumber}</span>
            </button>
            <button
              onClick={handleWhatsApp}
              className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-red-600 transition-colors font-semibold text-lg flex items-center justify-center space-x-2"
            >
              <MessageSquare className="w-6 h-6" />
              <span>WhatsApp Now</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;