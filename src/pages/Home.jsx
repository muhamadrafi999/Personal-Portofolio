import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import ProfilePhoto from '../assets/images/Foto_Muhamad Rafi.jpg';
import { FiMapPin, FiBookOpen, FiCode, FiHeart } from 'react-icons/fi';

const Home = () => {
  return (
    <SectionWrapper title="Tentang Saya">
      <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
        <div className="w-full max-w-5xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10">
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-32 h-32 bg-accent/10 rounded-full blur-2xl" />
                <div className="absolute -bottom-4 -right-4 w-36 h-36 bg-accent-light/10 rounded-full blur-2xl" />
                <div className="relative group">
                  <div className="absolute -inset-2 bg-gradient-to-r from-accent to-accent-light rounded-full blur opacity-40" />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-accent/20 to-accent-light/20 opacity-0 group-hover:opacity-100 transition duration-500" />
                  <img
                    src={ProfilePhoto}
                    alt="Profile"
                    className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-52 md:h-52 rounded-full object-cover border-4 border-dark shadow-2xl"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-accent rounded-full" />
                <div className="absolute -top-2 -right-2 w-3 h-3 bg-accent-light rounded-full animate-pulse" />
              </div>
            </div>
            <div className="text-center md:text-left flex-1 max-w-md">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent/10 rounded-full mb-4">
                <FiHeart className="w-3.5 h-3.5 text-accent-light" />
                <span className="text-xs text-accent-light font-medium">Halo, Selamat Datang!</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text mb-2">
                Muhamad Rafi
              </h1>
              <div className="inline-block px-4 py-1.5 bg-accent/5 rounded-full mb-4">
                <p className="text-accent-light text-sm sm:text-base font-medium">
                  Siswa PPLG | Web Developer Enthusiast
                </p>
              </div>
              <div className="space-y-2.5 text-gray-300 text-sm sm:text-base leading-relaxed mb-5">
                <p>
                  Saya seorang siswa jurusan Rekayasa Perangkat Lunak yang passionate 
                  dalam mengembangkan aplikasi web modern dan solusi digital kreatif.
                </p>
                <p>
                  Saat ini saya sedang fokus mengembangkan kemampuan di bidang pengembangan web 
                  dan terus belajar hal-hal baru. Saya juga menikmati tantangan dalam 
                  memecahkan berbagai masalah coding.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-dark/40 rounded-xl p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <FiMapPin className="w-4 h-4 text-accent-light" />
                    <p className="text-accent-light text-xs font-medium">Lokasi</p>
                  </div>
                  <p className="font-medium text-sm">Bogor, Indonesia</p>
                </div>
                <div className="bg-dark/40 rounded-xl p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <FiBookOpen className="w-4 h-4 text-accent-light" />
                    <p className="text-accent-light text-xs font-medium">Pendidikan</p>
                  </div>
                  <p className="font-medium text-sm">SMK PPLG</p>
                </div>
                <div className="bg-dark/40 rounded-xl p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <FiCode className="w-4 h-4 text-accent-light" />
                    <p className="text-accent-light text-xs font-medium">Pengalaman</p>
                  </div>
                  <p className="font-medium text-sm">2 Tahun di PPLG</p>
                </div>
                <div className="bg-dark/40 rounded-xl p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <FiHeart className="w-4 h-4 text-accent-light" />
                    <p className="text-accent-light text-xs font-medium">Status</p>
                  </div>
                  <p className="font-medium text-sm">Siswa Aktif</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Home;