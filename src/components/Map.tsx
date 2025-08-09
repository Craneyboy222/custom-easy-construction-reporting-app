import React from 'react';
import PropTypes from 'prop-types';

interface MapProps {
  latitude: number;
  longitude: number;
  zoom?: number;
  className?: string;
}

const Map: React.FC<MapProps> = ({ latitude, longitude, zoom = 10, className = '' }) => {
  return (
    <div
      className={`map ${className}`}
      role="application"
      aria-label="Map displaying location"
    >
      {/* Here you would use a map library like Leaflet or Google Maps */}
      <p>Map placeholder for ({latitude}, {longitude}) at zoom level {zoom}</p>
    </div>
  );
};

Map.propTypes = {
  latitude: PropTypes.number.isRequired,
  longitude: PropTypes.number.isRequired,
  zoom: PropTypes.number,
  className: PropTypes.string,
};

export default Map;
