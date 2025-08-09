import React from 'react';
import PropTypes from 'prop-types';
import 'rc-time-picker/assets/index.css';
import TimePicker from 'rc-time-picker';

interface TimePickerProps {
  value: any;
  onChange: (value: any) => void;
  className?: string;
}

const CustomTimePicker: React.FC<TimePickerProps> = ({ value, onChange, className = '' }) => {
  return (
    <TimePicker
      value={value}
      onChange={onChange}
      className={className}
      aria-label="Select time"
      showSecond={false}
    />
  );
};

CustomTimePicker.propTypes = {
  value: PropTypes.any.isRequired,
  onChange: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default CustomTimePicker;
