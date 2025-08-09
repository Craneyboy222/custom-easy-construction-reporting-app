import React, { useState } from 'react';
import PropTypes from 'prop-types';

interface FileUploadProps {
  onUpload: (files: FileList) => void;
  className?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onUpload, className = '' }) => {
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setIsUploading(true);
      onUpload(event.target.files);
      setIsUploading(false);
    }
  };

  return (
    <div className={className} aria-label="File upload">
      <input
        type="file"
        onChange={handleFileChange}
        className="file-input"
        aria-label="Choose file"
      />
      {isUploading && <div className="spinner" aria-label="Uploading files"></div>}
    </div>
  );
};

FileUpload.propTypes = {
  onUpload: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default FileUpload;
