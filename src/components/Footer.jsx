import React from 'react';

const Footer = () => {
  return (
    <footer className="py-4 sm:py-6 text-center border-t border-gray-800/50 mt-auto">
      <p className="text-gray-500 text-xs sm:text-sm px-4">
        © {new Date().getFullYear()} Muhamad Rafi. Dibuat dengan React & Tailwind CSS.
      </p>
    </footer>
  );
};

export default Footer;