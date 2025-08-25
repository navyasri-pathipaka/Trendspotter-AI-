
import React, { useState } from 'react';
import { Platform } from '../types';

interface AddInfluencerFormProps {
  onAddInfluencer: (name: string, handle: string, platform: Platform) => void;
}

export const AddInfluencerForm: React.FC<AddInfluencerFormProps> = ({ onAddInfluencer }) => {
  const [name, setName] = useState('');
  const [handle, setHandle] = useState('');
  const [platform, setPlatform] = useState<Platform>(Platform.X);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && handle.trim()) {
      onAddInfluencer(name, handle, platform);
      setName('');
      setHandle('');
      setPlatform(Platform.X);
    }
  };

  return (
    <div className="bg-brand-secondary p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold text-white mb-4">Add Influencer or Competitor</h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name (e.g., John Doe)"
            className="md:col-span-1 bg-brand-primary border border-gray-600 text-brand-text placeholder-brand-text-secondary text-sm rounded-lg focus:ring-brand-accent focus:border-brand-accent block w-full p-2.5"
            required
        />
        <input
            type="text"
            value={handle}
            onChange={(e) => setHandle(e.target.value)}
            placeholder="Handle (e.g., @johndoe)"
            className="md:col-span-1 bg-brand-primary border border-gray-600 text-brand-text placeholder-brand-text-secondary text-sm rounded-lg focus:ring-brand-accent focus:border-brand-accent block w-full p-2.5"
            required
        />
        <select
            value={platform}
            onChange={(e) => setPlatform(e.target.value as Platform)}
            className="md:col-span-1 bg-brand-primary border border-gray-600 text-brand-text text-sm rounded-lg focus:ring-brand-accent focus:border-brand-accent block w-full p-2.5"
        >
            {Object.values(Platform).map((p) => (
            <option key={p} value={p}>{p}</option>
            ))}
        </select>
        <button
            type="submit"
            className="md:col-span-1 text-white bg-brand-accent hover:bg-brand-accent-hover focus:ring-4 focus:outline-none focus:ring-indigo-500 font-medium rounded-lg text-sm w-full px-5 py-2.5 text-center transition-colors duration-200"
        >
            Add & Monitor
        </button>
        </form>
    </div>
  );
};
