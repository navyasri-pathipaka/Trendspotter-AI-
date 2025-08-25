
import { Influencer, Post, Platform } from './types';

export const INITIAL_INFLUENCERS: Influencer[] = [
  { id: 'inf-1', name: 'Gaurav Chaudhary', handle: '@technicalguruji', platform: Platform.YouTube, avatarUrl: 'https://i.pravatar.cc/48?u=inf-1' },
  { id: 'inf-2', name: 'Anand Mahindra', handle: '@anandmahindra', platform: Platform.X, avatarUrl: 'https://i.pravatar.cc/48?u=inf-2' },
  { id: 'inf-3', name: 'Virat Kohli', handle: '@virat.kohli', platform: Platform.Instagram, avatarUrl: 'https://i.pravatar.cc/48?u=inf-3' },
  { id: 'inf-4', name: 'Ankur Warikoo', handle: '@warikoo', platform: Platform.LinkedIn, avatarUrl: 'https://i.pravatar.cc/48?u=inf-4' },
  { id: 'inf-5', name: 'Jannat Zubair', handle: '@jannatzubair29', platform: Platform.Instagram, avatarUrl: 'https://i.pravatar.cc/48?u=inf-5' },
];

export const INITIAL_POSTS: Post[] = [
  {
    id: 'post-1',
    influencerId: 'inf-1',
    platform: Platform.YouTube,
    content: "Unboxing the latest flagship phone! 🔥 Is this the best camera in a smartphone yet? Full detailed review and camera comparison video is now live on my channel. Chaliye shuru karte hain!",
    timestamp: '2 hours ago',
    likes: 95000,
    comments: 8200,
    imageUrl: 'https://picsum.photos/seed/phone-unboxing/800/450'
  },
  {
    id: 'post-2',
    influencerId: 'inf-2',
    platform: Platform.X,
    content: "The spirit of 'jugaad' is India's unofficial national treasure. It’s not just about makeshift solutions, but a mindset of innovation under constraints. This ability to create value from scarce resources is what will power our future. Incredibly optimistic about our youth.",
    timestamp: '6 hours ago',
    likes: 22000,
    comments: 1500,
  },
  {
    id: 'post-3',
    influencerId: 'inf-3',
    platform: Platform.Instagram,
    content: "Focused and ready for the next challenge. Great team effort in the last game, and we're hungry for more. Onwards and upwards. 💪 #TeamIndia #Cricket",
    timestamp: '1 day ago',
    likes: 3400000,
    comments: 45000,
    imageUrl: 'https://picsum.photos/seed/cricket-match/600/600'
  },
  {
    id: 'post-4',
    influencerId: 'inf-4',
    platform: Platform.LinkedIn,
    content: "Your 20s are not for 'settling down'. They are for experimenting, failing, learning, and discovering who you are. Don't rush the process. The career you build in your 30s will be on the foundation of the risks you took in your 20s. What's one risk you're glad you took?",
    timestamp: '2 days ago',
    likes: 18000,
    comments: 1200,
  },
  {
    id: 'post-5',
    influencerId: 'inf-5',
    platform: Platform.Instagram,
    content: "New dance challenge! 😉 Can you match these steps? Tag me in your reels! #DanceChallenge #Trending #ReelsIndia",
    timestamp: '4 hours ago',
    likes: 850000,
    comments: 12000,
    imageUrl: 'https://picsum.photos/seed/dance-challenge/400/700'
  },
  {
    id: 'post-6',
    influencerId: 'inf-2',
    platform: Platform.X,
    content: "Received my new electric vehicle today. The quiet hum of an EV is the sound of progress. A sustainable future isn't a distant dream; it's a choice we make with every innovation and every purchase.",
    timestamp: '15 hours ago',
    likes: 31000,
    comments: 2100,
  },
];