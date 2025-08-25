import React from 'react';
import { Post, Influencer, Platform } from '../types';
import { YouTubeIcon, InstagramIcon, LinkedInIcon, TikTokIcon, XIcon, HeartIcon, ChatBubbleIcon, SparklesIcon, TrashIcon } from './Icons';
import { getProfileUrl } from '../utils';

interface PostCardProps {
  post: Post;
  influencer?: Influencer;
  isLoading: boolean;
  onGenerateReply: () => void;
  onDeletePost: () => void;
}

const platformIcons: Record<Platform, React.ReactNode> = {
  [Platform.YouTube]: <YouTubeIcon className="h-5 w-5 text-red-600" />,
  [Platform.Instagram]: <InstagramIcon className="h-5 w-5 text-pink-500" />,
  [Platform.LinkedIn]: <LinkedInIcon className="h-5 w-5 text-blue-500" />,
  [Platform.TikTok]: <TikTokIcon className="h-5 w-5 text-white" />,
  [Platform.X]: <XIcon className="h-5 w-5 text-gray-400" />,
};

const sentimentColors = {
  Positive: 'bg-green-500/20 text-green-400',
  Negative: 'bg-red-500/20 text-red-400',
  Neutral: 'bg-gray-500/20 text-gray-400',
  Unknown: 'bg-yellow-500/20 text-yellow-400',
};

const SkeletonLoader: React.FC = () => (
  <div className="animate-pulse flex space-x-4">
    <div className="flex-1 space-y-4 py-1">
      <div className="h-3 bg-gray-700 rounded w-3/4"></div>
      <div className="space-y-2">
        <div className="h-3 bg-gray-700 rounded"></div>
        <div className="h-3 bg-gray-700 rounded w-5/6"></div>
      </div>
      <div className="flex gap-2 pt-2">
        <div className="h-6 w-20 bg-gray-700 rounded-full"></div>
        <div className="h-6 w-24 bg-gray-700 rounded-full"></div>
      </div>
    </div>
  </div>
);

export const PostCard: React.FC<PostCardProps> = ({ post, influencer, isLoading, onGenerateReply, onDeletePost }) => {
  const { platform, content, timestamp, likes, comments, analysis, imageUrl } = post;

  const formattedLikes = likes >= 1000 ? `${(likes / 1000).toFixed(1)}k` : likes;
  const formattedComments = comments >= 1000 ? `${(comments / 1000).toFixed(1)}k` : comments;

  return (
    <div className="bg-brand-secondary p-5 rounded-xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:ring-2 hover:ring-brand-accent/50">
      <div className="flex items-start gap-4">
        {influencer && <img src={influencer.avatarUrl} alt={influencer.name} className="h-12 w-12 rounded-full object-cover border-2 border-brand-primary" />}
        <div className="flex-1">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <a
                href={influencer ? getProfileUrl(influencer.platform, influencer.handle) : '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 group"
                aria-label={`View ${influencer?.name}'s profile on ${influencer?.platform}`}
              >
                <span className="font-bold text-white group-hover:underline truncate">{influencer?.name || 'Unknown'}</span>
                <span className="text-sm text-brand-text-secondary truncate">{influencer?.handle || ''}</span>
              </a>
            </div>
            <div className="flex-shrink-0 flex items-center gap-2 text-brand-text-secondary text-sm ml-4">
              {platformIcons[platform]}
              <span>{timestamp}</span>
              <button onClick={onDeletePost} className="ml-1 text-gray-500 hover:text-red-500 transition-colors" aria-label="Delete post">
                <TrashIcon className="h-5 w-5" />
              </button>
            </div>
          </div>


          <p className="mt-2 text-brand-text leading-relaxed">{content}</p>

          {imageUrl && (
            <img src={imageUrl} alt="Post content" className="mt-4 rounded-lg w-full object-cover max-h-96" />
          )}

          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-6 text-brand-text-secondary">
               <div className="flex items-center gap-2">
                  <HeartIcon className="h-5 w-5" />
                  <span>{formattedLikes}</span>
              </div>
              <div className="flex items-center gap-2">
                  <ChatBubbleIcon className="h-5 w-5" />
                  <span>{formattedComments}</span>
              </div>
            </div>
            <button
              onClick={onGenerateReply}
              className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-brand-accent bg-brand-accent/10 rounded-full hover:bg-brand-accent/20 transition-colors"
              aria-label="Generate AI reply"
            >
              <SparklesIcon className="h-4 w-4" />
              Generate Reply
            </button>
          </div>
          
          <div className="mt-4 border-t border-brand-primary/50 pt-4">
             <h4 className="text-sm font-semibold text-brand-text-secondary mb-2">AI Analysis</h4>
            {isLoading ? (
              <SkeletonLoader />
            ) : analysis ? (
              <div>
                <div className="flex items-center gap-4">
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${sentimentColors[analysis.sentiment]}`}>
                    {analysis.sentiment}
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {analysis.keyTopics.map((topic, index) => (
                    <span key={index} className="px-3 py-1 text-xs font-medium bg-brand-primary rounded-full text-brand-text-secondary">
                      # {topic}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};