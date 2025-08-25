import React, { useState, useEffect, useCallback } from 'react';
import { TrendAnalysis, Post, Influencer, Platform, Tone } from './types';
import { INITIAL_INFLUENCERS, INITIAL_POSTS } from './constants';
import { analyzeAllPosts, analyzeSinglePost, generateReplies } from './services/geminiService';
import { AddInfluencerForm } from './components/AddInfluencerForm';
import { TrendAnalysisCard } from './components/TrendAnalysisCard';
import { PostCard } from './components/PostCard';
import { InfluencerSidebar } from './components/InfluencerSidebar';
import { LogoIcon } from './components/Icons';
import { GenerateReplyModal } from './components/GenerateReplyModal';

const App: React.FC = () => {
  const [influencers, setInfluencers] = useState<Influencer[]>(INITIAL_INFLUENCERS);
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [trendAnalysis, setTrendAnalysis] = useState<TrendAnalysis | null>(null);
  const [isAnalyzingTrends, setIsAnalyzingTrends] = useState<boolean>(true);
  const [isAnalyzingPosts, setIsAnalyzingPosts] = useState<boolean>(true);
  const [selectedInfluencer, setSelectedInfluencer] = useState<string | 'all'>('all');

  // State for the new Reply Generation Modal
  const [isReplyModalOpen, setIsReplyModalOpen] = useState<boolean>(false);
  const [selectedPostForReply, setSelectedPostForReply] = useState<Post | null>(null);
  const [isGeneratingReplies, setIsGeneratingReplies] = useState<boolean>(false);
  const [generatedReplies, setGeneratedReplies] = useState<string[]>([]);
  const [selectedTone, setSelectedTone] = useState<Tone>('Professional');


  const runAnalysis = useCallback(async () => {
    setIsAnalyzingTrends(true);
    setIsAnalyzingPosts(true);

    // Analyze all posts for overall trends
    try {
      if (posts.length > 0) {
        const trends = await analyzeAllPosts(posts);
        setTrendAnalysis(trends);
      } else {
        setTrendAnalysis(null);
      }
    } catch (error) {
      console.error("Failed to analyze trends:", error);
      // Set a default error state for trend analysis
      setTrendAnalysis({
        emergingTrends: ["Error analyzing trends"],
        overallSentiment: "Unknown",
        contentSummary: "Could not generate content summary due to an error."
      });
    } finally {
      setIsAnalyzingTrends(false);
    }

    // Analyze each post individually for sentiment and topics
    const postsToAnalyze = posts.filter(p => !p.analysis);
    if (postsToAnalyze.length === 0) {
        setIsAnalyzingPosts(false);
        return;
    }

    const analyzedPostsPromises = posts.map(async (post): Promise<Post> => {
      if (post.analysis) return post; // Skip already analyzed posts
      try {
        const analysis = await analyzeSinglePost(post.content);
        return { ...post, analysis };
      } catch (error) {
        console.error(`Failed to analyze post ${post.id}:`, error);
        return {
          ...post,
          analysis: { sentiment: 'Unknown', keyTopics: ['Analysis Failed'] },
        };
      }
    });

    const settledPosts = await Promise.all(analyzedPostsPromises);
    setPosts(settledPosts);
    setIsAnalyzingPosts(false);
  }, [posts]);


  useEffect(() => {
    runAnalysis();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addInfluencer = (name: string, handle: string, platform: Platform) => {
    const newInfluencer: Influencer = {
      id: `inf-${Date.now()}`,
      name,
      handle,
      platform,
      avatarUrl: `https://i.pravatar.cc/48?u=${Date.now()}`
    };
    setInfluencers(prev => [...prev, newInfluencer]);
  };
  
  const deleteInfluencer = (idToDelete: string) => {
    const influencerToDelete = influencers.find(inf => inf.id === idToDelete);
    if (!influencerToDelete) return;

    if (window.confirm(`Are you sure you want to delete ${influencerToDelete.name} and all their posts? This action cannot be undone.`)) {
      setInfluencers(prev => prev.filter(inf => inf.id !== idToDelete));
      setPosts(prev => prev.filter(post => post.influencerId !== idToDelete));
      if (selectedInfluencer === idToDelete) {
        setSelectedInfluencer('all');
      }
    }
  };

  const deletePost = (idToDelete: string) => {
     if (window.confirm(`Are you sure you want to delete this post?`)) {
        setPosts(prev => prev.filter(post => post.id !== idToDelete));
     }
  };

  const handleGenerateReplies = useCallback(async (post: Post, tone: Tone) => {
      const influencer = influencers.find(inf => inf.id === post.influencerId);
      if (!influencer) return;

      setIsGeneratingReplies(true);
      setGeneratedReplies([]);
      setSelectedTone(tone);
      try {
        const replies = await generateReplies(post.content, influencer.name, tone);
        setGeneratedReplies(replies);
      } catch (error) {
        console.error("Failed to generate replies:", error);
        setGeneratedReplies(["Sorry, couldn't generate replies due to an error."]);
      } finally {
        setIsGeneratingReplies(false);
      }
  }, [influencers]);

  const handleOpenReplyModal = useCallback((post: Post) => {
    setSelectedPostForReply(post);
    setIsReplyModalOpen(true);
    handleGenerateReplies(post, 'Professional');
  }, [handleGenerateReplies]);

  const handleCloseReplyModal = () => {
    setIsReplyModalOpen(false);
    setSelectedPostForReply(null);
    setGeneratedReplies([]);
  };
  
  const filteredPosts = posts.filter(post => 
    selectedInfluencer === 'all' || post.influencerId === selectedInfluencer
  );

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-brand-primary">
      <InfluencerSidebar 
        influencers={influencers}
        selectedInfluencer={selectedInfluencer}
        setSelectedInfluencer={setSelectedInfluencer}
        onDeleteInfluencer={deleteInfluencer}
      />
      
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <header className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <LogoIcon className="h-8 w-8 text-brand-accent" />
            <h1 className="text-2xl font-bold text-white">TrendSpotter AI</h1>
          </div>
        </header>
        
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-3">
            <TrendAnalysisCard analysis={trendAnalysis} isLoading={isAnalyzingTrends} />
          </div>

          <div className="xl:col-span-3">
            <AddInfluencerForm onAddInfluencer={addInfluencer} />
          </div>

          <div className="xl:col-span-3 space-y-4">
            <h2 className="text-xl font-semibold text-white">Recent Posts</h2>
            {filteredPosts.length > 0 ? (
              filteredPosts.map(post => {
                const influencer = influencers.find(inf => inf.id === post.influencerId);
                return (
                  <PostCard 
                    key={post.id} 
                    post={post} 
                    influencer={influencer} 
                    isLoading={isAnalyzingPosts && !post.analysis}
                    onGenerateReply={() => handleOpenReplyModal(post)}
                    onDeletePost={() => deletePost(post.id)}
                  />
                );
              })
            ) : (
              <div className="bg-brand-secondary rounded-lg p-8 text-center">
                <p className="text-brand-text-secondary">No posts found for the selected influencer.</p>
              </div>
            )}
          </div>
        </div>
      </main>
      
      {isReplyModalOpen && selectedPostForReply && (
          <GenerateReplyModal
            isOpen={isReplyModalOpen}
            onClose={handleCloseReplyModal}
            post={selectedPostForReply}
            influencer={influencers.find(inf => inf.id === selectedPostForReply.influencerId)}
            isLoading={isGeneratingReplies}
            replies={generatedReplies}
            onToneChange={(tone) => handleGenerateReplies(selectedPostForReply, tone)}
            selectedTone={selectedTone}
          />
      )}
    </div>
  );
};

export default App;