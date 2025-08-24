import React from 'react';
import { Award, Users, Clock, Heart } from 'lucide-react';

const About: React.FC = () => {
  const achievements = [
    {
      icon: <Award className="w-8 h-8" />,
      title: "Certified Orthodontist",
      description: "Board-certified with advanced training in orthodontics"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "1000+ Happy Patients",
      description: "Successfully treated thousands of patients with care"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "10+ Years Experience",
      description: "Decade of expertise in comprehensive dental care"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Compassionate Care",
      description: "Patient comfort and satisfaction is our top priority"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://media.licdn.com/dms/image/v2/D5603AQGgyEkzEfODQg/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1722489911345?e=1758758400&v=beta&t=YlJLAKl0auiHx0sS5NQVGBQTmeu8hmS7Xt95th9I7Rk"
                alt="Dr. Simran Chopra in clinic"
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-white rounded-xl p-6 shadow-lg border">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">5.0</div>
                <div className="text-gray-600">Google Rating</div>
                <div className="flex justify-center mt-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-500">★</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Content */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Meet Dr. Simran Chopra
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Welcome to my dental practice! I'm Dr. Simran Chopra, a dedicated and compassionate 
              Dental Surgeon committed to providing exceptional oral healthcare. With years of experience 
              and a passion for staying at the forefront of dental advancements, I utilize the latest 
              technologies and techniques to ensure you receive the best possible treatment.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {achievements.map((item, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="bg-blue-600 text-white rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-2">My Mission</h3>
              <p className="leading-relaxed">
                To create a relaxed and supportive environment where every patient feels comfortable 
                and confident in their dental care. I believe in personalized, gentle treatment that 
                prioritizes your comfort and well-being.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;