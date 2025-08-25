import React from 'react';
import { Line } from 'react-chartjs-2';
import { ChartData } from 'chart.js';
import 'chart.js/auto';
import 'tailwindcss/tailwind.css';

interface AreaChartProps {
  data: ChartData<'line', number[], string>;
  ariaLabel: string;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, ariaLabel }) => {
  if (!data || !data.datasets.length) {
    return <div className="text-center py-4">No data available</div>;
  }

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: 'top' as const,
      },
      tooltip: {
        enabled: true,
      },
    },
    scales: {
      x: {
        beginAtZero: true,
      },
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="flex justify-center items-center">
      <Line data={data} options={options} aria-label={ariaLabel} role="img" />
    </div>
  );
};

export default AreaChart;
