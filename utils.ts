import { Platform } from './types';

/**
 * Generates a full profile URL for a given social media platform and handle.
 * @param platform The social media platform (e.g., YouTube, X).
 * @param handle The user's handle (e.g., @mkbhd).
 * @returns A string containing the full URL to the profile.
 */
export const getProfileUrl = (platform: Platform, handle: string): string => {
  // Remove leading '@' for URL construction
  const cleanHandle = handle.startsWith('@') ? handle.substring(1) : handle;
  
  switch (platform) {
    case Platform.YouTube:
      // Modern YouTube handles use the '@' prefix
      return `https://www.youtube.com/@${cleanHandle}`;
    case Platform.Instagram:
      return `https://www.instagram.com/${cleanHandle}`;
    case Platform.LinkedIn:
      // This is a common format for personal profiles
      return `https://www.linkedin.com/in/${cleanHandle}`;
    case Platform.TikTok:
      return `https://www.tiktok.com/@${cleanHandle}`;
    case Platform.X:
      return `https://x.com/${cleanHandle}`;
    default:
      // Return a safe, non-navigable link if platform is unknown
      return '#';
  }
};
