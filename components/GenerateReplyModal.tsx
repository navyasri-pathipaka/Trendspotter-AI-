import React, { useState } from 'react';
import type { Post, Influencer, Tone } from '../types';
import { SparklesIcon, ClipboardIcon } from './Icons';

interface GenerateReplyModalProps {
  isOpen: boolean;
  onClose: () => void;
  post: Post;
  influencer?: Influencer;
  isLoading: boolean;
  replies: string[];
  onToneChange: (tone: Tone) => void;
  selectedTone: Tone;
}

const tones: Tone[] = ['Professional', 'Witty', 'Enthusiastic'];

const RepliesSkeletonLoader: React.FC = () => (
    <div className="space-y-3 animate-pulse">
        <div className="h-10 bg-brand-primary rounded-lg"></div>
        <div className="h-10 bg-brand-primary rounded-lg"></div>
        <div className="h-10 bg-brand-primary rounded-lg"></div>
    </div>
);

export const GenerateReplyModal: React.FC<GenerateReplyModalProps> = ({
  isOpen,
  onClose,
  post,
  influencer,
  isLoading,
  replies,
  onToneChange,
  selectedTone
}) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  if (!isOpen) return null;

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50"
        onClick={onClose}
        aria-modal="true"
        role="dialog"
    >
      <div 
        className="bg-brand-secondary rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden border border-brand-primary/50"
        onClick={e => e.stopPropagation()}
      >
        <header className="p-5 border-b border-brand-primary/50 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <SparklesIcon className="h-6 w-6 text-brand-accent" />
            <h2 className="text-lg font-bold text-white">AI Reply Assistant</h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white">&times;</button>
        </header>
        
        <main className="p-5 overflow-y-auto">
            <div className="bg-brand-primary/50 p-4 rounded-lg mb-4">
                <div className="flex items-center gap-3 mb-2">
                    <img src={influencer?.avatarUrl} alt={influencer?.name} className="h-8 w-8 rounded-full" />
                    <div>
                        <p className="font-semibold text-white">{influencer?.name}</p>
                        <p className="text-xs text-brand-text-secondary">{influencer?.handle}</p>
                    </div>
                </div>
                <p className="text-brand-text-secondary text-sm">{post.content}</p>
            </div>

            <div className="mb-4">
                <label className="text-sm font-semibold text-brand-text-secondary mb-2 block">Select a Tone</label>
                <div className="flex items-center gap-2">
                    {tones.map(tone => (
                        <button
                            key={tone}
                            onClick={() => onToneChange(tone)}
                            disabled={isLoading}
                            className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                                selectedTone === tone 
                                ? 'bg-brand-accent text-white'
                                : 'bg-brand-primary text-brand-text-secondary hover:bg-brand-primary/70'
                            } disabled:opacity-50 disabled:cursor-not-allowed`}
                        >
                            {tone}
                        </button>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="text-sm font-semibold text-brand-text-secondary mb-2">Generated Replies</h3>
                {isLoading ? (
                    <RepliesSkeletonLoader />
                ) : (
                    <div className="space-y-3">
                        {replies.map((reply, index) => (
                            <div key={index} className="bg-brand-primary p-3 rounded-lg flex items-center justify-between gap-3 group">
                                <p className="text-brand-text text-sm flex-1">{reply}</p>
                                <button
                                    onClick={() => handleCopy(reply, index)}
                                    className="bg-brand-accent/20 p-2 rounded-md opacity-0 group-hover:opacity-100 transition-opacity text-brand-accent hover:text-white hover:bg-brand-accent"
                                    aria-label="Copy reply"
                                >
                                    {copiedIndex === index ? (
                                        <span className="text-xs font-bold">Copied!</span>
                                    ) : (
                                        <ClipboardIcon className="h-4 w-4" />
                                    )}
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
      </div>
    </div>
  );
};
