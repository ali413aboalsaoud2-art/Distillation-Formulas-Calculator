
import React from 'react';

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  unit?: string;
}

const Slider: React.FC<SliderProps> = ({ label, value, min, max, step, onChange, unit }) => {
  return (
    <div className="w-full">
      <label className="flex justify-between items-center text-sm font-medium text-base-content/90 dark:text-dark-base-content/90">
        <span>{label}</span>
        <span className="font-bold text-primary">{value.toFixed(2)} {unit}</span>
      </label>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={onChange}
        className="w-full h-2 bg-base-300 dark:bg-dark-base-300 rounded-lg appearance-none cursor-pointer range-lg accent-primary"
      />
    </div>
  );
};

export default Slider;
