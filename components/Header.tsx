import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
        Gemini AI Tasker
      </h1>
      <p className="mt-2 text-lg text-gray-400">
        Your creative partner for questions and images.
      </p>
    </header>
  );
};

export default Header;
