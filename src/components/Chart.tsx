import React from 'react';
import { Bar } from 'react-chartjs-2';
import PropTypes from 'prop-types';

interface ChartProps {
  data: any;
  options: any;
  className?: string;
}

const Chart: React.FC<ChartProps> = ({ data, options, className = '' }) => {
  return (
    <div className={className} role="img" aria-label="Data chart">
      <Bar data={data} options={options} />
    </div>
  );
};

Chart.propTypes = {
  data: PropTypes.object.isRequired,
  options: PropTypes.object.isRequired,
  className: PropTypes.string,
};

export default Chart;
