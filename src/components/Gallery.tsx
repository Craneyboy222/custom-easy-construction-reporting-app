import React from 'react';

interface GalleryProps {
  images: string[];
}

const Gallery: React.FC<GalleryProps> = ({ images }) => {
  return (
    <div className="grid grid-cols-3 gap-2">
      {images.map((image, index) => (
        <img key={index} src={image} alt={`Gallery item ${index}`} className="w-full" />
      ))}
    </div>
  );
};

export default Gallery;