import { useState } from 'react'
import { Routes, Route } from 'react-router-dom';
import './App.css'
import { Link } from 'react-router-dom';
import ScrollToTop from './utilities/ScrollToUp';
import HomePage from './pages/Home';
import EventsPage from './pages/Events';
import GalleryPage from './pages/Gallery';
import TeamPage from './pages/Team';
import ContactPage from './pages/contact';
import Header from './components/Header'
import Footer from './components/Footer'



function App() {

  return (
    <>
      <div className="font-sans">
        <ScrollToTop/>
        <Header/>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
        <Footer/>
      </div>
    </>
  )
}

export default App
