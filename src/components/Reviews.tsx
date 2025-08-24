import React from 'react';
import { Star, Quote } from 'lucide-react';

const Reviews: React.FC = () => {
  const reviews = [
    {
      name: "Nikhil Yadav",
      rating: 5,
      text: "Her experience is the main key to provide right guidance to each customer. Very professional and caring approach.",
      date: "2 weeks ago"
    },
    {
      name: "MUKUL GOSWAMI",
      rating: 5,
      text: "Highly qualified orthodontist, Very professional with Excellent pair of hands. Great experience overall!",
      date: "3 weeks ago"
    },
    {
      name: "Pramod Mishra",
      rating: 5,
      text: "Good doctor & cool atmosphere. The clinic is very clean and modern. Highly recommend Dr. Simran!",
      date: "1 month ago"
    },
    {
      name: "Rahul Sharma",
      rating: 5,
      text: "Best dental treatment I've ever received. Dr. Simran is very gentle and explains everything clearly.",
      date: "1 month ago"
    },
    {
      name: "Priya Gupta",
      rating: 5,
      text: "Amazing service! The staff is friendly and Dr. Chopra is extremely knowledgeable and skilled.",
      date: "2 months ago"
    },
    {
      name: "Amit Kumar",
      rating: 5,
      text: "Painless treatment and excellent results. The clinic uses latest equipment and maintains high hygiene standards.",
      date: "2 months ago"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What Our Patients Say
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Don't just take our word for it - read what our satisfied patients have to say
          </p>
          
          <div className="flex items-center justify-center space-x-2 mb-8">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-current text-yellow-500" />
              ))}
            </div>
            <span className="text-2xl font-bold text-gray-900">5.0</span>
            <span className="text-gray-600">(112 reviews on Google)</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300 relative"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-blue-200" />
              
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold">
                  {review.name.charAt(0)}
                </div>
                <div className="ml-4">
                  <div className="font-semibold text-gray-900">{review.name}</div>
                  <div className="flex items-center">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current text-yellow-500" />
                    ))}
                  </div>
                </div>
              </div>
              
              <p className="text-gray-600 leading-relaxed mb-4">
                "{review.text}"
              </p>
              
              <div className="text-sm text-gray-500">
                {review.date}
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a
            href="https://g.page/r/CQj8X9Y7Z8Y5EBM/review"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
          >
            <Star className="w-5 h-5 mr-2" />
            Leave a Review on Google
          </a>
        </div>
      </div>
    </section>
  );
};

export default Reviews;