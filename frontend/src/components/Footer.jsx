import React from 'react';
import { Link } from 'react-router-dom';
import logo from './../assets/ce45422ad87f44a0d1979d9c9f65bcac145faa22.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHouse, faCalendarDays, faImage, faAddressBook, faUsers } from '@fortawesome/free-solid-svg-icons';
import { faFacebook, faInstagram, faLinkedin } from '@fortawesome/free-brands-svg-icons';

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">

       <div className="flex flex-col  justify-center items-center mb-10 gap-6 md:gap-0">
  {/* Logo and Name */}
  <div className="flex items-center space-x-4 mb-5">
    <img
      src={logo}
      alt="SESS Logo"
      className="h-14 w-10 object-cover object-left"
    />
    <div className="text-left">
      <p className="text-sm font-semibold leading-tight">SOFTWARE</p>
      <p className="text-sm font-semibold leading-tight">ENGINEERING</p>
      <p className="text-sm font-semibold leading-tight">STUDENT SOCIETY</p>
    </div>
  </div>

  {/* Tagline Centered */}
  <div className="w-full md:w-auto text-center">
    <p className="text-lg font-medium text-white">
      Empowering the next generation of software engineers
    </p>
  </div>
</div>


       {/* Links and Socials */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10 ml-16">

  {/* Quick Links */}
  <div className="ms-4">
    <h3 className="text-xl font-bold mb-4 text-white border-b-2 border-blue-500 inline-block pb-1">
      Quick Links
    </h3>
    <ul className="space-y-3 flex flex-col">
      <li className="flex items-center group">
        <FontAwesomeIcon icon={faHouse} className="pr-2 text-white group-hover:text-blue-400 transition-colors" />
        <Link 
          to="/" 
          className="text-white group-hover:text-blue-400 transition-colors relative"
        >
          Home
          <span className="absolute left-0 -bottom-0.5 w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
        </Link>
      </li>
      <li className="flex items-center group">
        <FontAwesomeIcon icon={faCalendarDays} className="pr-2 text-white group-hover:text-blue-400 transition-colors" />
        <Link to="/events" className="text-white group-hover:text-blue-400 transition-colors relative">
          Events
          <span className="absolute left-0 -bottom-0.5 w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
        </Link>
      </li>
      <li className="flex items-center group">
        <FontAwesomeIcon icon={faImage} className="pr-2 text-white group-hover:text-blue-400 transition-colors" />
        <Link to="/gallery" className="text-white group-hover:text-blue-400 transition-colors relative">
          Gallery
          <span className="absolute left-0 -bottom-0.5 w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
        </Link>
      </li>
      <li className="flex items-center group">
        <FontAwesomeIcon icon={faUsers} className="pr-2 text-white group-hover:text-blue-400 transition-colors" />
        <Link to="/team" className="text-white group-hover:text-blue-400 transition-colors relative">
          Team
          <span className="absolute left-0 -bottom-0.5 w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
        </Link>
      </li>
      <li className="flex items-center group">
        <FontAwesomeIcon icon={faAddressBook} className="pr-2 text-white group-hover:text-blue-400 transition-colors" />
        <Link to="/contact" className="text-white group-hover:text-blue-400 transition-colors relative">
          Contact
          <span className="absolute left-0 -bottom-0.5 w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
        </Link>
      </li>
    </ul>
  </div>

  {/* Social Media */}
  <div>
    <h3 className="text-xl font-bold mb-4 text-white border-b-2 border-blue-500 inline-block pb-1">
      Follow Us
    </h3>
    <ul className="flex flex-col space-y-3">
      <li className="flex items-center space-x-2 group">
        <FontAwesomeIcon 
          icon={faFacebook} 
          size="lg" 
          className="text-white group-hover:text-blue-400 transition-colors group-hover:scale-110 transform duration-300" 
        />
        <a href="#" className="text-white hover:text-blue-400 transition-colors">Facebook</a>
      </li>
      <li className="flex items-center space-x-2 group">
        <FontAwesomeIcon 
          icon={faInstagram} 
          size="lg" 
          className="text-white group-hover:text-pink-400 transition-colors group-hover:scale-110 transform duration-300" 
        />
        <a href="#" className="text-white hover:text-pink-400 transition-colors">Instagram</a>
      </li>
      <li className="flex items-center space-x-2 group">
        <FontAwesomeIcon 
          icon={faLinkedin} 
          size="lg" 
          className="text-white group-hover:text-blue-300 transition-colors group-hover:scale-110 transform duration-300" 
        />
        <a href="#" className="text-white hover:text-blue-300 transition-colors">LinkedIn</a>
      </li>
    </ul>
  </div>
</div>


        {/* Footer Bottom */}
        <div className="text-center text-blue-200 text-sm">
          © 2025 SESS — Software Engineering Student Society. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
