
import React from 'react';
import { LeafIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="bg-beige-200/80 backdrop-blur-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4 flex justify-center items-center">
        <LeafIcon className="h-8 w-8 text-mint-500 mr-3" />
        <h1 className="text-3xl font-serif text-stone-700 tracking-wider">
          Serenity Flow
        </h1>
      </div>
       <div className="h-0.5 bg-gradient-to-r from-transparent via-mint-200 to-transparent"></div>
    </header>
  );
};

export default Header;
