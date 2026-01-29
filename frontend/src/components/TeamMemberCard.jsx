import { Instagram, Facebook, Linkedin, Crown } from 'lucide-react';

export default function TeamMemberCard({ name, position, image, socialLinks = {}, isRectangle = false, isLead = false }) {
  return (
    <div className="text-center group relative">
      {/* Lead Badge */}
      {isLead && (
        <div className="absolute -top-2 -right-2 z-10 bg-yellow-400 text-yellow-900 rounded-full p-1 shadow-lg">
          <Crown size={16} />
        </div>
      )}
      
      {/* Image Container - Rectangle with increased height */}
      <div className={`mx-auto mb-4 bg-gray-300 overflow-hidden shadow-lg transition-all duration-300 group-hover:shadow-xl ${
        isRectangle 
          ? 'w-64 h-80 rounded-lg' // Rectangle with more height
          : 'w-48 h-48 rounded-full' // Circle (fallback)
      }`}>
        {image ? (
          <img
            src={image}
            alt={name}
            className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
              isRectangle ? 'rounded-lg' : 'rounded-full'
            }`}
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center ${
            isRectangle ? 'rounded-lg' : 'rounded-full'
          }`}>
            <span className="text-white text-lg font-bold">
              {name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
        )}
      </div>
      
      {/* Name and Position */}
      <h3 className="text-2xl font-bold text-blue-900 mb-2">{name}</h3>
      <p className="text-blue-600 mb-4 font-medium">
        {isLead ? 'Lead' : 'Member'}
        {position && ` • ${position}`}
      </p>
      
      {/* Social Media Links - Always visible */}
      <div className="flex justify-center gap-4 mt-4">
        {socialLinks?.instagram && (
          <a 
            href={socialLinks.instagram} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-pink-600 hover:text-pink-800 transition-colors transform hover:scale-110"
            title="Instagram"
          >
            <Instagram size={20} />
          </a>
        )}
        {socialLinks?.facebook && (
          <a 
            href={socialLinks.facebook} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 transition-colors transform hover:scale-110"
            title="Facebook"
          >
            <Facebook size={20} />
          </a>
        )}
        {socialLinks?.linkedin && (
          <a 
            href={socialLinks.linkedin} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-700 hover:text-blue-900 transition-colors transform hover:scale-110"
            title="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
        )}
        
        {/* Show message if no social links */}
        {!socialLinks?.instagram && !socialLinks?.facebook && !socialLinks?.linkedin && (
          <span className="text-gray-400 text-sm">No social links</span>
        )}
      </div>
    </div>
  );
}