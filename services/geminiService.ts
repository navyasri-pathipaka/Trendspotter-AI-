import { GoogleGenAI, Type } from "@google/genai";
import type { TrendAnalysis, Post, PostAnalysis, Tone } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const trendAnalysisSchema = {
  type: Type.OBJECT,
  properties: {
    emergingTrends: {
      type: Type.ARRAY,
      description: "List of 3-5 emerging trends, topics, or content formats observed in the posts.",
      items: { type: Type.STRING }
    },
    overallSentiment: {
      type: Type.STRING,
      description: "A single word describing the overall sentiment: Positive, Negative, or Neutral."
    },
    contentSummary: {
      type: Type.STRING,
      description: "A concise 2-3 sentence summary of the main themes and topics discussed across all posts."
    }
  },
  required: ["emergingTrends", "overallSentiment", "contentSummary"]
};

const postAnalysisSchema = {
  type: Type.OBJECT,
  properties: {
    sentiment: {
      type: Type.STRING,
      description: "The sentiment of the post: Positive, Negative, or Neutral."
    },
    keyTopics: {
      type: Type.ARRAY,
      description: "An array of 2-4 keywords or short phrases that are the key topics of the post.",
      items: { type: Type.STRING }
    }
  },
  required: ["sentiment", "keyTopics"]
};

const replyGenerationSchema = {
    type: Type.OBJECT,
    properties: {
        replies: {
            type: Type.ARRAY,
            description: "An array of exactly 3 distinct, engaging, and relevant reply suggestions.",
            items: { type: Type.STRING }
        }
    },
    required: ["replies"]
}


export const analyzeAllPosts = async (posts: Post[]): Promise<TrendAnalysis> => {
  const postsForAnalysis = posts.map(p => ({
    platform: p.platform,
    content: p.content
  }));

  const prompt = `
    You are a marketing analyst AI for a major brand. I will provide you with a list of recent social media posts from influencers and competitors in our niche. Your task is to analyze this content and provide a concise summary.

    Analyze the following posts:
    ${JSON.stringify(postsForAnalysis, null, 2)}

    Based on all the provided posts, provide your analysis in the specified JSON format. The analysis should identify emerging trends, the overall sentiment across all posts, and a brief summary of the key topics discussed.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: trendAnalysisSchema
    }
  });

  const text = response.text.trim();
  return JSON.parse(text) as TrendAnalysis;
};

export const analyzeSinglePost = async (postContent: string): Promise<PostAnalysis> => {
  const prompt = `
    Analyze the sentiment and identify key topics for the following social media post.
    Post: "${postContent}"
    Respond in the specified JSON format.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
        responseMimeType: "application/json",
        responseSchema: postAnalysisSchema
    }
  });

  const text = response.text.trim();
  return JSON.parse(text) as PostAnalysis;
};

export const generateReplies = async (postContent: string, influencerName: string, tone: Tone): Promise<string[]> => {
    const prompt = `
      You are an expert social media manager for a leading brand. Your task is to generate 3 potential replies to a social media post from an influencer named ${influencerName}.
      
      The tone of the replies must be: ${tone}.
      
      The replies should be engaging, relevant to the post's content, and concise. Do not use hashtags unless they are present in the original post.
      
      Original post: "${postContent}"
      
      Generate exactly 3 distinct replies in the specified JSON format.
    `;
  
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
          responseMimeType: "application/json",
          responseSchema: replyGenerationSchema
      }
    });
  
    const text = response.text.trim();
    const parsed = JSON.parse(text) as { replies: string[] };
    return parsed.replies;
};
