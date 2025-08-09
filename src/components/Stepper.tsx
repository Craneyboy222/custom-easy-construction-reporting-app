import React from 'react';

interface Step {
  label: string;
  description?: string;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <div className="flex justify-between items-center">
      {steps.map((step, index) => (
        <div key={index} className="flex-1">
          <div className={`relative mb-2 ${index < steps.length - 1 ? 'pr-10' : ''}`}>
            <div className="flex items-center">
              <div className="flex items-center justify-center w-8 h-8 bg-blue-500 rounded-full">
                <span className="text-white">{index + 1}</span>
              </div>
              {index < steps.length - 1 && (
                <div className="flex-1 h-px bg-blue-200"></div>
              )}
            </div>
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-gray-700">{step.label}</p>
            {step.description && <p className="text-xs text-gray-500">{step.description}</p>}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Stepper;