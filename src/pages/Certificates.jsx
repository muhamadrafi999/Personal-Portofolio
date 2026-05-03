import React, { useState } from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { certificates } from '../data/certificates';
import { FiX, FiZoomIn, FiAward } from 'react-icons/fi';

const Certificates = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedTitle, setSelectedTitle] = useState(null);

  const openModal = (image, title) => {
    setSelectedImage(image);
    setSelectedTitle(title);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedImage(null);
    setSelectedTitle(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <>
      <SectionWrapper title="Sertifikat Saya">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full border border-accent/30 mb-4">
            <FiAward className="w-4 h-4 text-accent-light" />
            <span className="text-sm text-accent-light font-medium">Pencapaian</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold gradient-text mb-2">
            Sertifikat & Penghargaan
          </h2>
          <p className="text-gray-400 text-sm max-w-lg mx-auto">
            Beberapa sertifikat yang telah saya peroleh selama perjalanan belajar
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {certificates.map((cert, index) => (
            <div
              key={cert.id}
              className="group bg-gradient-to-br from-dark/40 to-dark/20 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div 
                className="relative overflow-hidden h-56 cursor-pointer"
                onClick={() => openModal(cert.image, cert.title)}
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-dark/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                  <div className="bg-accent/80 rounded-full p-3 transform scale-90 group-hover:scale-100 transition-transform duration-300">
                    <FiZoomIn className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg sm:text-xl text-white group-hover:text-accent-light transition-colors duration-300">
                  {cert.title}
                </h3>
                <p className="text-accent-light text-sm mt-1 flex items-center gap-1">
                  <span className="inline-block w-1.5 h-1.5 bg-accent-light rounded-full" />
                  {cert.issuer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md animate-fade-in"
          onClick={closeModal}
        >
          <div className="relative max-w-4xl w-full mx-4">
            <button
              onClick={closeModal}
              className="absolute -top-12 right-0 md:-top-14 md:right-0 p-2 bg-dark/80 hover:bg-accent rounded-full transition-all duration-300 hover:scale-110 z-10"
            >
              <FiX className="w-6 h-6 text-white" />
            </button>
            <div className="relative bg-dark/50 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={selectedImage}
                alt={selectedTitle}
                className="w-full h-auto max-h-[80vh] object-contain"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-dark/90 to-transparent p-4">
                <h3 className="text-white font-bold text-lg text-center">
                  {selectedTitle}
                </h3>
              </div>
            </div>
            <p className="text-center text-gray-500 text-xs mt-4">
              Klik di luar gambar untuk menutup
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default Certificates;