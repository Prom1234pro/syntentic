// src/pages/BotBuilder.tsx
import React, { useState } from 'react';

const BotBuilder: React.FC = () => {
  const [botName, setBotName] = useState('');
  const [botAvatar, setBotAvatar] = useState('');
  const [greeting, setGreeting] = useState('');
  const [model, setModel] = useState('llama3-8b-8192');
  const [temperature, setTemperature] = useState(0.7);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({
      botName,
      botAvatar,
      greeting,
      model,
      temperature,
    });
    // TODO: Call backend API to save bot
  };

  return (
    <div className="max-w-4xl mx-auto bg-white shadow rounded-lg p-6">
      <h1 className="text-2xl font-semibold mb-4">Create a New Bot</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Bot Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Bot Name</label>
          <input
            type="text"
            value={botName}
            onChange={(e) => setBotName(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            placeholder="e.g., Support Assistant"
            required
          />
        </div>

        {/* Bot Avatar URL */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Avatar URL</label>
          <input
            type="text"
            value={botAvatar}
            onChange={(e) => setBotAvatar(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            placeholder="https://example.com/avatar.png"
          />
        </div>

        {/* Greeting Message */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Greeting Message</label>
          <textarea
            value={greeting}
            onChange={(e) => setGreeting(e.target.value)}
            rows={3}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            placeholder="Hi there! How can I help you today?"
          />
        </div>

        {/* Model Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Model</label>
          <select
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          >
            <option value="llama3-8b-8192">LLaMA 3 8B</option>
            <option value="llama3-70b-8192">LLaMA 3 70B</option>
            <option value="mixtral-8x7b">Mixtral 8x7B</option>
          </select>
        </div>

        {/* Temperature Slider */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Temperature ({temperature})
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={temperature}
            onChange={(e) => setTemperature(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <button
            type="submit"
            className="bg-indigo-600 text-white px-4 py-2 rounded-md shadow hover:bg-indigo-700"
          >
            Save Bot
          </button>
        </div>
      </form>
    </div>
  );
};

export default BotBuilder;
