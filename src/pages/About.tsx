import React from 'react';
import { Award, Users, Clock, Heart, GraduationCap, Target } from 'lucide-react';

const About: React.FC = () => {
  const qualifications = [
    "Bachelor of Dental Surgery (BDS)",
    "Advanced Certificate in Orthodontics",
    "Member of Indian Dental Association",
    "Certified in Modern Dental Technologies"
  ];

  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Compassionate Care",
      description: "We treat every patient with kindness and understanding, ensuring comfort throughout your visit."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Excellence",
      description: "We maintain the highest standards in dental care using advanced techniques and equipment."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Patient-Centered",
      description: "Your needs and concerns are our priority. We create personalized treatment plans for you."
    },
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: "Continuous Learning",
      description: "We stay updated with latest dental technologies and treatments to serve you better."
    }
  ];

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-5xl font-bold text-gray-900 mb-6">
                About Dr. Simran Chopra
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                A dedicated dental professional committed to transforming smiles and improving oral health 
                with compassionate, state-of-the-art dental care in the heart of New Delhi.
              </p>
              
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">10+</div>
                  <div className="text-gray-600">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">1000+</div>
                  <div className="text-gray-600">Happy Patients</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://media.licdn.com/dms/image/v2/D5603AQGgyEkzEfODQg/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1722489911345?e=1758758400&v=beta&t=YlJLAKl0auiHx0sS5NQVGBQTmeu8hmS7Xt95th9I7Rk"
                alt="Dr. Simran Chopra"
                className="w-full h-[600px] object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Professional Background */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-8">
                Professional Background
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Dr. Simran Chopra brings over a decade of experience in comprehensive dental care. 
                Her journey in dentistry began with a passion for helping people achieve healthy, 
                beautiful smiles through advanced dental treatments and compassionate care.
              </p>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Qualifications</h3>
              <div className="space-y-4">
                {qualifications.map((qualification, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span className="text-gray-700">{qualification}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">My Approach to Dental Care</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                "I believe that every patient deserves personalized attention and gentle care. My approach 
                combines the latest dental technologies with a warm, compassionate touch to ensure that 
                your dental experience is comfortable and stress-free."
              </p>
              
              <div className="bg-white rounded-xl p-6 border-l-4 border-blue-600">
                <h4 className="font-semibold text-gray-900 mb-2">Philosophy</h4>
                <p className="text-gray-600">
                  "Prevention is better than cure. I focus on educating my patients about oral health 
                  maintenance while providing the highest quality treatments when needed."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These core values guide everything we do at DentiStree, ensuring that every patient 
              receives exceptional care in a comfortable environment.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-xl p-8 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinic Facilities */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                State-of-the-Art Facilities
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our modern clinic is equipped with the latest dental technology and designed to 
                provide a comfortable, stress-free environment for all our patients.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-sm">✓</span>
                  </div>
                  <span className="text-gray-700">Digital X-ray technology for accurate diagnosis</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-sm">✓</span>
                  </div>
                  <span className="text-gray-700">Modern sterilization equipment for safety</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-sm">✓</span>
                  </div>
                  <span className="text-gray-700">Comfortable treatment chairs and ambiance</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-sm">✓</span>
                  </div>
                  <span className="text-gray-700">Advanced orthodontic equipment</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Modern dental clinic interior"
                className="w-full h-[500px] object-cover rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;