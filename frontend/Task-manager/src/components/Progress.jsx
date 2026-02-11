
import React from 'react';

const Progress = ({ progress, status }) => {
  const getBarColor = () => {
    switch (status) {
      case "In Progress":
        return "bg-cyan-500";
      case "Completed":
        return "bg-indigo-500";
      default:
        return "bg-violet-500";
    }
  };

  return (
    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mt-1.5">
      <div
        className={`h-full ${getBarColor()} transition-all duration-300 ease-in-out`}
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

export default Progress;
