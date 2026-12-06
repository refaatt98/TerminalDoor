import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

// List of search engine domains to detect
const SEARCH_ENGINES = [
  'google.com',
  'google.co.uk',
  'google.ca',
  'google.com.au',
  'google.de',
  'google.fr',
  'google.com.sa',
  'google.ae',
  'bing.com',
  'yahoo.com',
  'duckduckgo.com',
  'yandex.com',
  'baidu.com'
];

const useSearchEngineRedirect = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Check if we've already done a search engine redirect this session
    const hasRedirected = sessionStorage.getItem('searchEngineRedirected');
    
    // Only redirect if not already on homepage and haven't redirected yet
    if (location.pathname === '/' || hasRedirected) {
      return;
    }

    // Check if visitor came from a search engine
    const referrer = document.referrer.toLowerCase();
    const isFromSearchEngine = SEARCH_ENGINES.some(engine => 
      referrer.includes(engine)
    );

    // Don't redirect if:
    // 1. No referrer (direct link/bookmark/typed URL)
    // 2. Referrer is from same domain (internal navigation)
    // 3. Referrer is not from search engine
    if (!referrer || 
        referrer.includes(window.location.hostname) || 
        !isFromSearchEngine) {
      return;
    }

    // Only redirect visitors coming specifically from search engines
    if (isFromSearchEngine) {
      // Mark that we've done the redirect for this session
      sessionStorage.setItem('searchEngineRedirected', 'true');
      
      // Add a small delay to ensure page loads properly
      setTimeout(() => {
        navigate('/', { replace: true });
      }, 100);
    }
  }, [navigate, location.pathname]);
};

export default useSearchEngineRedirect;