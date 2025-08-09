import React from 'react';
import PropTypes from 'prop-types';

interface VideoProps {
  src: string;
  className?: string;
  controls?: boolean;
}

const Video: React.FC<VideoProps> = ({ src, className = '', controls = true }) => {
  return (
    <video className={className} controls={controls} aria-label="Video player">
      <source src={src} type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  );
};

Video.propTypes = {
  src: PropTypes.string.isRequired,
  className: PropTypes.string,
  controls: PropTypes.bool,
};

export default Video;
