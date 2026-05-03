import React from 'react';

const SectionWrapper = ({ children, title }) => {
  return (
    <div className="animate-fade-in">
      {title && (
        <h1 className="text-2xl md:text-3xl font-bold mb-6 gradient-text">
          {title}
        </h1>
      )}
      {children}
    </div>
  );
};

export default SectionWrapper;