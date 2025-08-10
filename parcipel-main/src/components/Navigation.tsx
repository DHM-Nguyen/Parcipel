import React from 'react';

const Navigation = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="w-full px-4 py-3 flex items-center justify-center">
        <div className="font-montserrat font-bold text-xl text-primary">Parcipel</div>
      </div>
    </nav>
  );
};

export default Navigation;