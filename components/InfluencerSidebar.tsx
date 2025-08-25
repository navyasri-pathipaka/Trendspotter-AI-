import React from 'react';
import type { Influencer } from '../types';
import { ExternalLinkIcon, LogoIcon, TrashIcon } from './Icons';
import { getProfileUrl } from '../utils';

interface InfluencerSidebarProps {
  influencers: Influencer[];
  selectedInfluencer: string;
  setSelectedInfluencer: (id: string) => void;
  onDeleteInfluencer: (id: string) => void;
}

export const InfluencerSidebar: React.FC<InfluencerSidebarProps> = ({ influencers, selectedInfluencer, setSelectedInfluencer, onDeleteInfluencer }) => {
  return (
    <aside className="w-full lg:w-64 bg-brand-secondary flex-shrink-0 p-4 lg:p-6 border-b lg:border-b-0 lg:border-r border-brand-primary/50">
      <div className="flex items-center gap-3 mb-6 hidden lg:flex">
        <LogoIcon className="h-8 w-8 text-brand-accent" />
        <h1 className="text-xl font-bold text-white">Dashboard</h1>
      </div>
      <h2 className="text-sm font-semibold text-brand-text-secondary uppercase tracking-wider mb-3">Monitoring</h2>
      <nav className="flex flex-row lg:flex-col gap-2">
        <button
          onClick={() => setSelectedInfluencer('all')}
          className={`flex items-center w-full text-left gap-3 p-2 rounded-md transition-colors duration-200 ${
            selectedInfluencer === 'all'
              ? 'bg-brand-accent text-white font-semibold'
              : 'text-brand-text-secondary hover:bg-brand-primary/50 hover:text-white'
          }`}
        >
          <div className="h-8 w-8 rounded-full bg-brand-primary flex items-center justify-center font-bold">All</div>
          <span className="hidden lg:inline">All Influencers</span>
        </button>
        {influencers.map(influencer => (
          <button
            key={influencer.id}
            onClick={() => setSelectedInfluencer(influencer.id)}
            className={`group flex items-center justify-between w-full text-left p-2 rounded-md transition-colors duration-200 ${
              selectedInfluencer === influencer.id
                ? 'bg-brand-accent text-white font-semibold'
                : 'text-brand-text-secondary hover:bg-brand-primary/50 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3 overflow-hidden">
                <img src={influencer.avatarUrl} alt={influencer.name} className="h-8 w-8 rounded-full object-cover flex-shrink-0" />
                <div className="hidden lg:flex flex-col">
                  <span className="font-medium text-sm leading-tight truncate">{influencer.name}</span>
                  <span className="text-xs opacity-75 leading-tight truncate">{influencer.handle}</span>
                </div>
            </div>
            <div className="hidden lg:flex items-center opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
               <a
                href={getProfileUrl(influencer.platform, influencer.handle)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-1 text-gray-400 hover:text-brand-accent"
                aria-label={`View ${influencer.name}'s profile`}
              >
                <ExternalLinkIcon className="h-4 w-4" />
              </a>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteInfluencer(influencer.id);
                }}
                className="p-1 text-gray-400 hover:text-red-500"
                aria-label={`Delete ${influencer.name}`}
              >
                <TrashIcon className="h-4 w-4" />
              </button>
            </div>
          </button>
        ))}
      </nav>
    </aside>
  );
};