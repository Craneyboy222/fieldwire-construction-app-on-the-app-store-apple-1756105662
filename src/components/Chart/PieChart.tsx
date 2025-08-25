import React from 'react';
import { Pie } from 'react-chartjs-2';
import { ChartData } from 'chart.js';
import 'chart.js/auto';
import 'tailwindcss/tailwind.css';

interface PieChartProps {
  data: ChartData<'pie', number[], string>;
  ariaLabel: string;
}

const PieChart: React.FC<PieChartProps> = ({ data, ariaLabel }) => {
  if (!data || !data.datasets.length) {
    return <div className="text-center py-4">No data available</div>;
  }

  return (
    <div className="flex justify-center items-center">
      <Pie data={data} aria-label={ariaLabel} role="img" />
    </div>
  );
};

export default PieChart;
