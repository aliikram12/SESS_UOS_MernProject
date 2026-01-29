import React from 'react';
import { Link } from 'react-router-dom';
import logo from './../assets/IMG_20250802_181940.jpg';
import logo2 from './../assets/ce45422ad87f44a0d1979d9c9f65bcac145faa22.png';
const Header = () => {
  return (
   <header className="bg-blue-900 text-white">
        <div className="container mx-auto pl-20 px-14 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className=' flex space-x-2'>
          <img src={logo2} alt="logo" className="h-12 w-10 object-cover object-left" />
              <div className="text-left h-12 flex flex-col justify-center leading-none">
                <p className="text-[11px] font-semibold leading-tight">SOFTWARE</p>
                <p className="text-[11px] font-semibold leading-tight">ENGINEERING</p>
                <p className="text-[11px] font-semibold leading-tight">STUDENT SOCIETY</p>
              </div>
          </div>

          {/* Navigation */}
          <nav className="flex space-x-3">
            <Link to="/"
                className="bg-white text-blue-600 border-4 border-white
             hover:bg-blue-600 hover:text-white hover:border-blue-600
             px-4 py-2 rounded-full text-sm font-medium
             transition-all duration-300">
              Home
            </Link>
            <Link to="/events"
            className="bg-white text-blue-600 border-4 border-white
             hover:bg-blue-600 hover:text-white hover:border-blue-600
             px-4 py-2 rounded-full text-sm font-medium
             transition-all duration-300">
              Events
            </Link>
            <Link to="/gallery"
                className="bg-white text-blue-600 border-4 border-white
             hover:bg-blue-600 hover:text-white hover:border-blue-600
             px-4 py-2 rounded-full text-sm font-medium
             transition-all duration-300">
              Gallery
            </Link>
            <Link to="/team"
             className="bg-white text-blue-600 border-4 border-white
             hover:bg-blue-600 hover:text-white hover:border-blue-600
             px-4 py-2 rounded-full text-sm font-medium
             transition-all duration-300">
              Team
            </Link>
            <Link to="/contact"
            className="bg-white text-blue-600 border-4 border-white
             hover:bg-blue-600 hover:text-white hover:border-blue-600
             px-4 py-2 rounded-full text-sm font-medium
             transition-all duration-300">
              Contact
            </Link>
          </nav>
        </div>
      </header>

  );
};

export default Header;
