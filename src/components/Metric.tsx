import React from 'react';

interface MetricProps {
  label: string;
  value: number | string;
  unit?: string;
}

const Metric: React.FC<MetricProps> = ({ label, value, unit }) => {
  return (
    <div className="bg-gray-100 p-4 rounded shadow">
      <div className="text-gray-600">{label}</div>
      <div className="text-3xl font-bold">
        {value}
        {unit && <span className="text-xl">{unit}</span>}
      </div>
    </div>
  );
};

export default Metric;
