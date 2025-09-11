import { useState } from "react";

interface TimePeriodSelectorProps {
  options: {
    value: string;
    label: string;
  }[];
}
const TimePeriodSelector: React.FC<TimePeriodSelectorProps> = ({ options }) => {
  const [selectedPeriod, setSelectedPeriod] = useState("Month");

  const handlePeriodChange = (period: string) => {
    setSelectedPeriod(period);
  };

  return (
    <div className="flex justify-between">
      <div className="flex gap-2">
        {options.map((option) => (
          <div
            key={option.value}
            className={`px-3 py-1 text-sm cursor-pointer transition-colors duration-200 border-gray-800 ${
              selectedPeriod === option.value
                ? "border-2 text-gray-800 font-medium rounded-2xl"
                : "text-gray-400 hover:text-gray-600"
            }`}
            onClick={() => handlePeriodChange(option.value)}
          >
            {option.label}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TimePeriodSelector;
