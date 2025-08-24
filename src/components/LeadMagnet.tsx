import React, { useState } from 'react';
import { X, Download, CheckCircle } from 'lucide-react';

interface LeadMagnetProps {
  onClose: () => void;
}

const LeadMagnet: React.FC<LeadMagnetProps> = ({ onClose }) => {
  const [isDownloaded, setIsDownloaded] = useState(false);

  const handleDownload = () => {
    // Simulate download process
    setIsDownloaded(true);
    
    // Create and download a sample PDF (in a real app, this would be a proper PDF)
    const content = `
DENTISTREE DENTAL CLINIC - FREE DENTAL CARE GUIDE

Your Complete Guide to Oral Health by Dr. Simran Chopra

TABLE OF CONTENTS:
1. Daily Oral Hygiene Routine
2. Common Dental Problems & Prevention
3. When to Visit Your Dentist
4. Dental Emergency First Aid
5. Nutrition for Healthy Teeth
6. Oral Care for Different Life Stages

CHAPTER 1: DAILY ORAL HYGIENE ROUTINE

The Foundation of Good Oral Health:
• Brush your teeth twice daily with fluoride toothpaste
• Use a soft-bristled toothbrush
• Replace your toothbrush every 3-4 months
• Floss daily to remove plaque between teeth
• Use mouthwash for additional protection

CHAPTER 2: COMMON DENTAL PROBLEMS & PREVENTION

Tooth Decay:
- Limit sugary and acidic foods
- Rinse your mouth after eating
- Regular dental checkups

Gum Disease:
- Proper brushing technique
- Regular flossing
- Professional cleanings

CHAPTER 3: WHEN TO VISIT YOUR DENTIST

Regular Checkups: Every 6 months
Emergency Visits:
• Severe tooth pain
• Broken or knocked-out tooth
• Swelling or infection
• Persistent bleeding gums

For appointments, contact:
DentiStree Dental Clinic
Dr. Simran Chopra
Phone: 079824 96040
Email: dentistree11@gmail.com
Address: Shop no. 7, Near Vanshika Garden, Badarpur, Delhi 110044

© 2024 DentiStree Dental Clinic. All rights reserved.
    `;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'DentiStree-Dental-Care-Guide.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <X size={24} />
        </button>
        
        {!isDownloaded ? (
          <>
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-4">
                <Download size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Free Dental Care Guide
              </h3>
              <p className="text-gray-600">
                Get Dr. Simran Chopra's comprehensive guide to maintaining excellent oral health at home.
              </p>
            </div>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-gray-700">Daily oral hygiene routine</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-gray-700">Prevention of common dental problems</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-gray-700">When to visit your dentist</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-gray-700">Emergency dental care tips</span>
              </div>
            </div>
            
            <button
              onClick={handleDownload}
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center space-x-2"
            >
              <Download size={20} />
              <span>Download Free Guide</span>
            </button>
            
            <p className="text-xs text-gray-500 text-center mt-4">
              By downloading, you agree to receive helpful dental care tips from DentiStree.
            </p>
          </>
        ) : (
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto mb-4">
              <CheckCircle size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Download Started!
            </h3>
            <p className="text-gray-600 mb-6">
              Your free dental care guide is being downloaded. Check your downloads folder.
            </p>
            <p className="text-sm text-blue-600 font-medium">
              For personalized dental care, schedule an appointment with Dr. Simran Chopra today!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeadMagnet;