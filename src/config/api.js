/**
 * API Configuration
 * Contains API endpoints and keys for various government data sources
 */

export const API_CONFIG = {
  // Google Civic Information API
  GOOGLE_CIVIC_API: {
    BASE_URL: 'https://www.googleapis.com/civicinfo/v2',
    KEY: process.env.GOOGLE_CIVIC_API_KEY || '',
  },
  
  // ProPublica Congress API
  PROPUBLICA: {
    BASE_URL: 'https://api.propublica.org/congress/v1',
    KEY: process.env.PROPUBLICA_API_KEY || '',
  },
  
  // Congress.gov API
  CONGRESS_GOV: {
    BASE_URL: 'https://api.congress.gov/v3',
    KEY: process.env.CONGRESS_API_KEY || '',
  },
  
  // n8n Backend (for custom workflows and data aggregation)
  N8N_BACKEND: {
    BASE_URL: process.env.N8N_BACKEND_URL || 'http://localhost:5678',
    ENDPOINTS: {
      REPRESENTATIVES: '/webhook/representatives',
      BILLS: '/webhook/bills',
      VOTES: '/webhook/votes',
      NEWS: '/webhook/news',
      CONTACT: '/webhook/contact',
    },
  },
  
  // PostgreSQL connection (for n8n backend)
  DATABASE: {
    HOST: process.env.DB_HOST || 'localhost',
    PORT: process.env.DB_PORT || 5432,
    NAME: process.env.DB_NAME || 'ugov',
    USER: process.env.DB_USER || 'postgres',
    PASSWORD: process.env.DB_PASSWORD || '',
  },
  
  // Mapbox
  MAPBOX: {
    ACCESS_TOKEN: process.env.MAPBOX_ACCESS_TOKEN || '',
    STYLE_URL: 'mapbox://styles/mapbox/streets-v12',
  },
};

export default API_CONFIG;
