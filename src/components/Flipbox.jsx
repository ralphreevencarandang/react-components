import React from "react";
import gsap from 'gsap'
import { useState, useRef } from "react";
const Flipbox = ({ frontContent, backContent, frontBg = 'bg-blue-600', backBg = 'bg-purple-600' }) => {
   const [isFlipped, setIsFlipped] = useState(false);
  const cardRef = useRef(null);

  const handleFlip = () => {
    const newFlipped = !isFlipped;
    setIsFlipped(newFlipped);

    gsap.to(cardRef.current, {
      rotationY: newFlipped ? 180 : 0,
      duration: 0.6,
      ease: 'power2.inOut'
    });
  };

    const defaultFront = (
    <div className="flex flex-col items-center justify-center h-full p-6">
      <div className="w-20 h-20 md:w-24 md:h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-4">
        <span className="text-4xl md:text-5xl">🎯</span>
      </div>
      <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Front Side</h3>
      <p className="text-white text-opacity-80 text-center text-sm md:text-base">
        Click to flip the card
      </p>
    </div>
  );

  const defaultBack = (
    <div className="flex flex-col items-center justify-center h-full p-6">
      <div className="w-20 h-20 md:w-24 md:h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-4">
        <span className="text-4xl md:text-5xl">✨</span>
      </div>
      <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Back Side</h3>
      <p className="text-white text-opacity-80 text-center text-sm md:text-base">
        Click again to flip back
      </p>
    </div>
  );

  
    return (
    <div className="w-full bg-gray-100 py-12 md:py-16 lg:py-20 px-4">
      <div className="max-w-md mx-auto perspective-1000">
        <div
          ref={cardRef}
        //   onClick={handleFlip}
          onMouseEnter={handleFlip}
          onMouseLeave={handleFlip}
          className="relative w-full h-64 md:h-80 lg:h-96 cursor-pointer"
          style={{ transformStyle: 'preserve-3d' }}
          
        >
          {/* Front */}
          <div
            className={`absolute inset-0 ${frontBg} rounded-2xl shadow-2xl`}
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden'
            }}
          >
            {frontContent || defaultFront}
          </div>

          {/* Back */}
          <div
            className={`absolute inset-0 ${backBg} rounded-2xl shadow-2xl`}
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)'
            }}
          >
            {backContent || defaultBack}
          </div>
        </div>
      </div>
    </div>

  );
};

export default Flipbox;
