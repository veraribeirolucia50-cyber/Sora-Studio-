import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full p-4 text-center border-b border-gray-200 dark:border-gray-800">
      <h1 className="text-2xl md:text-3xl font-bold tracking-wider text-gray-900 dark:text-gray-100">Sora Studio</h1>
    </header>
  );
};

export default Header;