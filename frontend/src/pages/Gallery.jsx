import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Gallery() {
  const [activeTab, setActiveTab] = useState('photos');
  const [mediaItems, setMediaItems] = useState([]);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMedia();
  }, []);

  useEffect(() => {
    if (activeTab === 'photos') {
      fetchMedia('Image');
    } else {
      fetchMedia('Video');
    }
  }, [activeTab]);

  const fetchMedia = async (category = 'Image') => {
    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:5000/api/media/category/${category}`);
      console.log('Fetched media:', res.data);
      setMediaItems(res.data);
    } catch (error) {
      console.error('Error fetching media:', error);
    } finally {
      setLoading(false);
    }
  };

  const nextCarousel = () => {
    setCarouselIndex((prevIndex) => 
      prevIndex === mediaItems.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevCarousel = () => {
    setCarouselIndex((prevIndex) => 
      prevIndex === 0 ? mediaItems.length - 1 : prevIndex - 1
    );
  };

  const imagesForCarousel = mediaItems
    .filter(item => item.fileType === 'image')
    .slice(0, 5);

  // Function to get correct file URL
  const getFileUrl = (fileName) => {
    return `http://localhost:5000/uploads/media/${fileName}`;
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12 container mx-auto">
      {/* Page Title */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-blue-800 mb-4">Gallery</h1>
        <p className="text-xl text-blue-600 mb-8">
          A look back at our events and moments
        </p>

        {/* Tab Navigation */}
        <div className="flex justify-center space-x-4">
          <button
            onClick={() => setActiveTab('photos')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'photos'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
            }`}
          >
            Photos
          </button>
          <button
            onClick={() => setActiveTab('videos')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'videos'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
            }`}
          >
            Videos
          </button>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="text-center py-16">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading media...</p>
        </div>
      ) : (
        <>
          {activeTab === 'photos' && (
            <>
              {/* Photo Grid */}
              {mediaItems.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {mediaItems.map((item, index) => (
                      <div key={item._id} className="relative group cursor-pointer bg-white rounded-lg shadow-lg overflow-hidden">
                        <img
                          src={getFileUrl(item.file)}
                          alt={item.description}
                          className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                          onError={(e) => {
                            console.error('Image failed to load:', item.file);
                            console.log('Full URL:', getFileUrl(item.file));
                            e.target.src = 'https://via.placeholder.com/400x300/cccccc/969696?text=Image+Not+Found';
                          }}
                          onLoad={() => console.log('Image loaded successfully:', item.file)}
                        />
                        <div className="p-4">
                          <p className="text-gray-700 font-medium">{item.description}</p>
                          <p className="text-xs text-gray-500 mt-1">{item.file}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Carousel Section */}
                  {imagesForCarousel.length > 0 && (
                    <section className="mb-12">
                      <h2 className="text-3xl font-bold text-blue-800 mb-6 text-center">
                        Featured Images
                      </h2>
                      <div className="relative max-w-4xl mx-auto bg-white rounded-lg shadow-xl overflow-hidden">
                        <div className="relative h-96">
                          <img
                            src={getFileUrl(imagesForCarousel[carouselIndex]?.file)}
                            alt={imagesForCarousel[carouselIndex]?.description}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              console.error('Carousel image failed to load:', imagesForCarousel[carouselIndex]?.file);
                              e.target.src = 'https://via.placeholder.com/800x400/cccccc/969696?text=Carousel+Image+Not+Found';
                            }}
                          />
                          
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6 text-white">
                            <p className="text-lg font-semibold">
                              {imagesForCarousel[carouselIndex]?.description}
                            </p>
                          </div>
                          
                          {imagesForCarousel.length > 1 && (
                            <>
                              <button 
                                onClick={prevCarousel}
                                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-70 transition-opacity"
                              >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                              </button>
                              <button 
                                onClick={nextCarousel}
                                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-70 transition-opacity"
                              >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                              </button>
                            </>
                          )}
                        </div>

                        {imagesForCarousel.length > 1 && (
                          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                            {imagesForCarousel.map((_, index) => (
                              <button
                                key={index}
                                onClick={() => setCarouselIndex(index)}
                                className={`w-3 h-3 rounded-full transition-all ${
                                  index === carouselIndex ? 'bg-white scale-125' : 'bg-white bg-opacity-50'
                                }`}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    </section>
                  )}
                </>
              ) : (
                <div className="text-center py-16">
                  <p className="text-gray-500">No photos available. Add some from the admin panel.</p>
                </div>
              )}
            </>
          )}

          {activeTab === 'videos' && (
            <>
              {mediaItems.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mediaItems.map((item) => (
                    <div key={item._id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                      <div className="relative pt-[56.25%]">
                        <video
                          src={getFileUrl(item.file)}
                          controls
                          className="absolute top-0 left-0 w-full h-full object-cover"
                        >
                          Your browser does not support the video tag.
                        </video>
                      </div>
                      <div className="p-4">
                        <p className="text-gray-700 font-medium">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-gray-500">No videos available.</p>
                </div>
              )}
            </>
          )}
        </>
      )}
    </main>
  );
}