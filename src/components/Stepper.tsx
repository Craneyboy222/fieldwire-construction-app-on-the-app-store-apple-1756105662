import React from 'react';

interface StepperProps {
  steps: string[];
  currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <div className="flex justify-between items-center">
      {steps.map((step, index) => (
        <div key={index} className="flex items-center">
          <div
            className={
              index <= currentStep ? 'bg-blue-500 text-white' : 'bg-gray-300 text-black'
            }
            aria-current={index === currentStep ? 'step' : undefined}
            style={{ borderRadius: '50%', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            {index + 1}
          </div>
          {index < steps.length - 1 && <div className="flex-1 bg-gray-400 h-1 mx-2" />}
        </div>
      ))}
    </div>
  );
};

export default Stepper;
