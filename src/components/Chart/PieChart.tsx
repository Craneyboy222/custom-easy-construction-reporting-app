import React from 'react';
import { Pie } from 'react-chartjs-2';
import { ChartData, ChartOptions } from 'chart.js';
import 'chart.js/auto';
import { useEffect, useState } from 'react';
import { Spinner } from '../Spinner';
import { ErrorBoundary } from '../ErrorBoundary';

interface PieChartProps {
  data: ChartData<'pie'>;
  options?: ChartOptions<'pie'>;
}

export const PieChart: React.FC<PieChartProps> = ({ data, options }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        // Simulate data fetching
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setLoading(false);
      } catch (err) {
        setError(err as Error);
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) return <Spinner />;
  if (error) return <div role="alert">Error loading chart: {error.message}</div>;

  return (
    <ErrorBoundary>
      <div role="region" aria-label="Pie chart">
        <Pie data={data} options={options} />
      </div>
    </ErrorBoundary>
  );
};