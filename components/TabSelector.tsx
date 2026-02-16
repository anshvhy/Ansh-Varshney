import React from 'react';
import { AITask } from '../types';

interface TabSelectorProps {
  currentTask: AITask;
  onTaskChange: (task: AITask) => void;
}

const TabSelector: React.FC<TabSelectorProps> = ({ currentTask, onTaskChange }) => {
  const commonButtonClasses = 'w-full py-3 px-4 text-sm font-semibold rounded-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900';
  const activeButtonClasses = 'bg-blue-600 text-white shadow-lg';
  const inactiveButtonClasses = 'bg-gray-700 text-gray-300 hover:bg-gray-600';

  return (
    <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
      <button
        onClick={() => onTaskChange('QA')}
        className={`${commonButtonClasses} ${currentTask === 'QA' ? activeButtonClasses : inactiveButtonClasses}`}
      >
        Ask a Question
      </button>
      <button
        onClick={() => onTaskChange('IMAGE')}
        className={`${commonButtonClasses} ${currentTask === 'IMAGE' ? activeButtonClasses : inactiveButtonClasses}`}
      >
        Generate Image
      </button>
    </div>
  );
};

export default TabSelector;
