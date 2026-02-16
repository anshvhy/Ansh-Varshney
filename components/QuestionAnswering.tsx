import React, { useState } from 'react';
import { generateAnswer } from '../services/geminiService';
import { LoadingSpinner } from './LoadingSpinner';

const QuestionAnswering: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [response, setResponse] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || loading) return;

    setLoading(true);
    setError('');
    setResponse('');

    try {
      const answer = await generateAnswer(prompt);
      setResponse(answer);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-2xl font-semibold text-center text-gray-200">Ask me anything</h2>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., Why is the sky blue?"
          className="flex-grow bg-gray-900 border border-gray-600 rounded-lg p-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:outline-none transition duration-200 resize-none"
          rows={2}
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !prompt.trim()}
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors duration-300 flex items-center justify-center"
        >
          {loading ? <LoadingSpinner /> : 'Submit'}
        </button>
      </form>
      
      <div className="mt-4 min-h-[100px]">
        {error && <div className="bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-lg">{error}</div>}
        {response && (
           <div className="bg-gray-900/70 p-4 rounded-lg border border-gray-700">
            <h3 className="text-lg font-semibold text-blue-400 mb-2">Answer:</h3>
            <p className="text-gray-300 whitespace-pre-wrap leading-relaxed">{response}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestionAnswering;
