interface Config {
  API_URL: string;
  SOCKET_URL: string;
  ENV: string;
  ENABLE_NOTIFICATIONS: boolean;
  ENABLE_DARK_MODE: boolean;
}

const getConfig = (): Config => {
  // Default to localhost for development
  const defaultApiUrl = 'http://localhost:5001';
  const defaultSocketUrl = 'http://localhost:5001';

  return {
    API_URL: process.env.REACT_APP_API_URL || defaultApiUrl,
    SOCKET_URL: process.env.REACT_APP_SOCKET_URL || defaultSocketUrl,
    ENV: process.env.REACT_APP_ENV || 'development',
    ENABLE_NOTIFICATIONS: process.env.REACT_APP_ENABLE_NOTIFICATIONS === 'true',
    ENABLE_DARK_MODE: process.env.REACT_APP_ENABLE_DARK_MODE === 'true',
  };
};

export const config = getConfig();

// Helper functions
export const isProduction = () => config.ENV === 'production';
export const isDevelopment = () => config.ENV === 'development';

// API endpoints helper
export const getApiUrl = (endpoint: string) => {
  const baseUrl = config.API_URL.endsWith('/') 
    ? config.API_URL.slice(0, -1) 
    : config.API_URL;
  
  const cleanEndpoint = endpoint.startsWith('/') 
    ? endpoint 
    : `/${endpoint}`;
    
  return `${baseUrl}${cleanEndpoint}`;
};

console.log('🔧 Frontend Configuration:', {
  API_URL: config.API_URL,
  SOCKET_URL: config.SOCKET_URL,
  ENV: config.ENV
});
