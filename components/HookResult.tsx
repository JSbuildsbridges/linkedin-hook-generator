'use client';

import { useState } from 'react';

interface HookResultProps {
  hooks: string[];
}

export default function HookResult({ hooks }: HookResultProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyToClipboard = async (hook: string, index: number) => {
    try {
      await navigator.clipboard.writeText(hook);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4">Your Hooks</h2>
      <p className="text-gray-600 mb-6">
        Click any hook to copy it to your clipboard
      </p>

      <div className="space-y-3">
        {hooks.map((hook, index) => (
          <div
            key={index}
            onClick={() => copyToClipboard(hook, index)}
            className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 cursor-pointer transition-all group"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <span className="text-sm text-gray-400 mr-2">#{index + 1}</span>
                <span className="text-gray-800">{hook}</span>
              </div>
              <button className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {copiedIndex === index ? (
                  <span className="text-green-600 text-sm font-medium">Copied!</span>
                ) : (
                  <svg
                    className="w-5 h-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-600">
          💡 <strong>Pro tip:</strong> Test different hook styles to see which gets more engagement on your profile!
        </p>
      </div>
    </div>
  );
}
