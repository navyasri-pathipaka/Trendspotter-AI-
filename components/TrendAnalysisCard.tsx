
import React from 'react';
import type { TrendAnalysis } from '../types';
import { TrendUpIcon } from './Icons';

interface TrendAnalysisCardProps {
  analysis: TrendAnalysis | null;
  isLoading: boolean;
}

const SkeletonLoader: React.FC<{className?: string}> = ({className}) => (
    <div className={`animate-pulse bg-gray-700 rounded ${className}`}></div>
);

export const TrendAnalysisCard: React.FC<TrendAnalysisCardProps> = ({ analysis, isLoading }) => {
  if (isLoading) {
    return (
        <div className="bg-brand-secondary p-6 rounded-xl shadow-lg">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <TrendUpIcon className="h-6 w-6 text-brand-accent" />
                AI Trend Analysis
            </h2>
            <div className="space-y-4">
                <div>
                    <SkeletonLoader className="h-4 w-1/3 mb-2" />
                    <div className="flex flex-wrap gap-2">
                        <SkeletonLoader className="h-6 w-24 rounded-full" />
                        <SkeletonLoader className="h-6 w-32 rounded-full" />
                        <SkeletonLoader className="h-6 w-28 rounded-full" />
                    </div>
                </div>
                <div>
                    <SkeletonLoader className="h-4 w-1/4 mb-2" />
                    <SkeletonLoader className="h-4 w-5/6" />
                    <SkeletonLoader className="h-4 w-4/6 mt-1" />
                </div>
                 <div>
                    <SkeletonLoader className="h-4 w-1/5 mb-2" />
                    <SkeletonLoader className="h-6 w-20 rounded-full" />
                </div>
            </div>
        </div>
    );
  }

  if (!analysis) {
    return null;
  }
  
  const sentimentColors: {[key: string]: string} = {
    Positive: 'bg-green-500/20 text-green-400',
    Negative: 'bg-red-500/20 text-red-400',
    Neutral: 'bg-gray-500/20 text-gray-400',
    Unknown: 'bg-yellow-500/20 text-yellow-400',
  };

  return (
    <div className="bg-gradient-to-br from-brand-secondary to-gray-800 p-6 rounded-xl shadow-lg border border-brand-primary/50">
      <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
        <TrendUpIcon className="h-6 w-6 text-brand-accent" />
        AI Trend Analysis
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-brand-text-secondary uppercase tracking-wider mb-2">Emerging Trends</h3>
            <div className="flex flex-wrap gap-2">
            {analysis.emergingTrends.map((trend, index) => (
                <span key={index} className="px-3 py-1.5 text-sm font-medium bg-brand-primary rounded-full text-brand-text">
                {trend}
                </span>
            ))}
            </div>
            <h3 className="text-sm font-semibold text-brand-text-secondary uppercase tracking-wider mt-6 mb-2">Content Summary</h3>
            <p className="text-brand-text-secondary">{analysis.contentSummary}</p>
        </div>
        <div>
            <h3 className="text-sm font-semibold text-brand-text-secondary uppercase tracking-wider mb-2">Overall Sentiment</h3>
            <span className={`px-4 py-1.5 text-sm font-bold rounded-full ${sentimentColors[analysis.overallSentiment] || sentimentColors.Unknown}`}>
                {analysis.overallSentiment}
            </span>
        </div>
      </div>
    </div>
  );
};
