import React, { useState } from 'react';

interface CarouselProps {
  images: string[];
}

const Carousel: React.FC<CarouselProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
  };

  return (
    <div className="relative">
      <button className="absolute left-0 p-2 bg-gray-500 text-white" onClick={handlePrev}>&lt;</button>
      <img src={images[currentIndex]} alt="carousel" className="w-full" />
      <button className="absolute right-0 p-2 bg-gray-500 text-white" onClick={handleNext}>&gt;</button>
    </div>
  );
};

export default Carousel;