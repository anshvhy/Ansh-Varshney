import React, { useState } from 'react';
import { generateImage } from '../services/geminiService';
import { LoadingSpinner } from './LoadingSpinner';

const ImageGeneration: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [imageUrl, setImageUrl] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || loading) return;

    setLoading(true);
    setError('');
    setImageUrl('');

    try {
      const base64Data = await generateImage(prompt);
      setImageUrl(`data:image/jpeg;base64,${base64Data}`);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-2xl font-semibold text-center text-gray-200">Generate an Image</h2>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., A futuristic city skyline at sunset"
          className="flex-grow bg-gray-900 border border-gray-600 rounded-lg p-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-purple-500 focus:outline-none transition duration-200"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !prompt.trim()}
          className="px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg shadow-md hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors duration-300 flex items-center justify-center"
        >
          {loading ? <LoadingSpinner /> : 'Generate'}
        </button>
      </form>

      <div className="mt-4 min-h-[256px] w-full flex justify-center items-center bg-gray-900/50 rounded-lg border border-dashed border-gray-600 p-4">
        {loading && <div className="flex flex-col items-center gap-2 text-gray-400"><LoadingSpinner /><p>Generating your masterpiece...</p></div>}
        {error && <div className="bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-lg text-center">{error}</div>}
        {imageUrl && (
          <img 
            src={imageUrl} 
            alt={prompt} 
            className="rounded-lg shadow-2xl max-w-full h-auto max-h-96" 
          />
        )}
        {!loading && !error && !imageUrl && (
          <p className="text-gray-500">Your generated image will appear here.</p>
        )}
      </div>
    </div>
  );
};

export default ImageGeneration;
