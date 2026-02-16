import React, { useState } from 'react';
import { AITask } from './types';
import Header from './components/Header';
import TabSelector from './components/TabSelector';
import QuestionAnswering from './components/QuestionAnswering';
import ImageGeneration from './components/ImageGeneration';

const App: React.FC = () => {
  const [currentTask, setCurrentTask] = useState<AITask>('QA');

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl">
        <Header />
        <main className="mt-8">
          <TabSelector currentTask={currentTask} onTaskChange={setCurrentTask} />
          <div className="mt-6 p-6 bg-gray-800/50 rounded-lg shadow-2xl border border-gray-700 backdrop-blur-sm">
            {currentTask === 'QA' ? <QuestionAnswering /> : <ImageGeneration />}
          </div>
        </main>
         <footer className="text-center mt-8 text-gray-500 text-sm">
            <p>Powered by Google Gemini</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
