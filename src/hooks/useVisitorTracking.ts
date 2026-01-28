import { useEffect, useRef } from 'react';

interface VisitorData {
  url: string;
  referrer: string;
  screenResolution: string;
  language: string;
  timezone: string;
  userEmail?: string;
  userName?: string;
}

export const useVisitorTracking = () => {
  const hasTracked = useRef(false);

  const collectVisitorData = (): VisitorData => {
    return {
      url: window.location.href,
      referrer: document.referrer || 'Direct',
      screenResolution: `${window.screen.width}x${window.screen.height}`,
      language: navigator.language || 'Unknown',
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Unknown'
    };
  };

  // Removed email collection popup - now tracks visitors silently

  const trackVisitor = async (visitorData: VisitorData) => {
    try {
      const response = await fetch('/api/visitor', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(visitorData)
      });

      const result = await response.json();
      
      if (result.success) {
        console.log('✅ Visitor tracked successfully:', result.visitorId);
      } else {
        console.error('❌ Failed to track visitor:', result.message);
      }
    } catch (error) {
      console.error('❌ Error tracking visitor:', error);
    }
  };

  useEffect(() => {
    // Only track once per session
    if (hasTracked.current) {
      return;
    }

    // Wait a bit to ensure the page is fully loaded
    const timer = setTimeout(() => {
      const visitorData = collectVisitorData();
      
      // Track visitor without email collection popup
      trackVisitor(visitorData);
      hasTracked.current = true;
    }, 1000); // 1 second delay

    return () => clearTimeout(timer);
  }, []);

  return {
    trackVisitor: (customData?: Partial<VisitorData>) => {
      const visitorData = {
        ...collectVisitorData(),
        ...customData
      };
      trackVisitor(visitorData);
    }
  };
};
