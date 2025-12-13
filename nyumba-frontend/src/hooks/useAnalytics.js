import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Hook to initialize Vercel Analytics and track page views
 * Automatically tracks route changes and page performance metrics
 */
export const useAnalytics = () => {
  const location = useLocation();

  useEffect(() => {
    // Dynamically import analytics only in browser
    if (typeof window !== 'undefined') {
      try {
        // Import Vercel Analytics
        import('@vercel/analytics/react').then(({ inject }) => {
          inject();
        });
        
        // Import Web Vitals for performance monitoring
        import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
          getCLS(console.log);
          getFID(console.log);
          getFCP(console.log);
          getLCP(console.log);
          getTTFB(console.log);
        });
      } catch (error) {
        console.log('Analytics not available (development mode)');
      }
    }
  }, []);

  // Track page views on route change
  useEffect(() => {
    if (typeof window !== 'undefined' && window.va) {
      // Vercel Analytics tracks route changes automatically
      window.va?.track('pageview', {
        path: location.pathname,
        referrer: document.referrer,
      });
    }
  }, [location]);
};

export default useAnalytics;

