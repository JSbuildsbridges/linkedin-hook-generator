'use client';

import { useState, useEffect } from 'react';
import { hookStyles, HookStyle } from '@/lib/hooks-config';
import { getSessionCredits, decrementCredits } from '@/lib/utils';
import HookResult from './HookResult';

export default function HookGenerator() {
  const [topic, setTopic] = useState('');
  const [style, setStyle] = useState<HookStyle>('story');
  const [hooks, setHooks] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [credits, setCredits] = useState<number | null>(null);

  useEffect(() => {
    setCredits(getSessionCredits());
  }, []);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      setError('Please enter a topic');
      return;
    }

    if (credits === null || credits <= 0) {
      setError('No credits remaining. Refresh the page to get 3 more free hooks!');
      return;
    }

    setLoading(true);
    setError('');
    setHooks([]);

    try {
      const response = await fetch('/api/generate-hooks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, style }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate hooks');
      }

      const data = await response.json();
      setHooks(data.hooks);

      // Decrement credits
      const newCredits = decrementCredits();
      setCredits(newCredits);

    } catch (err) {
      setError('Something went wrong. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-2">LinkedIn Hook Generator</h1>
        <p className="text-gray-600">
          Generate compelling hooks for your LinkedIn posts in seconds
        </p>
        <p className="text-sm text-gray-500 mt-2">
          {credits !== null ? `${credits} free ${credits === 1 ? 'generation' : 'generations'} remaining this session` : '\u00A0'}
        </p>
      </div>

      {/* Input Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">
            What's your post about?
          </label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., I just launched my startup after 2 years"
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={loading}
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-3">
            Choose your hook style
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {Object.entries(hookStyles).map(([key, config]) => (
              <button
                key={key}
                onClick={() => setStyle(key as HookStyle)}
                disabled={loading}
                className={`p-4 rounded-lg border-2 text-left transition-all ${
                  style === key
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-semibold mb-1">{config.name}</div>
                <div className="text-sm text-gray-600">{config.description}</div>
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
            {error}
          </div>
        )}

        <button
          onClick={handleGenerate}
          disabled={loading || credits === null || credits <= 0}
          className={`w-full py-3 rounded-lg font-semibold transition-all ${
            loading || credits === null || credits <= 0
              ? 'bg-gray-300 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          {loading ? 'Generating...' : 'Generate 10 Hooks'}
        </button>
      </div>

      {/* Results */}
      {hooks.length > 0 && <HookResult hooks={hooks} />}
    </div>
  );
}
