# API Integration Guide

This document explains how UGOV integrates with government APIs and the n8n backend.

## Architecture Overview

```
Mobile App
    ↓
API Service Layer (src/services/)
    ↓
    ├─→ Google Civic API (direct)
    ├─→ ProPublica API (direct)
    ├─→ Congress.gov API (direct)
    └─→ n8n Backend (aggregation)
            ↓
        PostgreSQL Cache
```

## API Services

### 1. Google Civic Information API

**Service:** `src/services/googleCivicApi.js`

**Purpose:** Fetch representatives by location

**Endpoints Used:**
- `/representatives` - Get elected officials by address
- `/voterinfo` - Get voter registration information

**Rate Limits:**
- 25,000 requests/day (free tier)
- Consider caching responses

**Example Usage:**
```javascript
import googleCivicApi from './src/services/googleCivicApi';

// By coordinates
const reps = await googleCivicApi.getRepresentativesByCoordinates(
  37.7749,  // latitude
  -122.4194 // longitude
);

// By address
const reps = await googleCivicApi.getRepresentativesByAddress(
  "1600 Pennsylvania Avenue NW, Washington, DC"
);
```

**Response Format:**
```javascript
[
  {
    id: "U.S. Senator-0",
    name: "Dianne Feinstein",
    office: "U.S. Senator",
    party: "Democratic Party",
    phones: ["(202) 224-3841"],
    urls: ["https://www.feinstein.senate.gov"],
    emails: [],
    photoUrl: "https://...",
    address: {
      line1: "331 Hart Senate Office Building",
      city: "Washington",
      state: "DC",
      zip: "20510"
    },
    channels: [
      { type: "Twitter", id: "SenFeinstein" }
    ],
    level: "country",
    roles: ["legislatorUpperBody"]
  }
]
```

### 2. ProPublica Congress API

**Service:** `src/services/propublicaApi.js`

**Purpose:** Bills, votes, and member information

**Endpoints Used:**
- `/{congress}/{chamber}/bills/introduced.json` - Recent bills
- `/{congress}/bills/{bill-id}.json` - Bill details
- `/members/{member-id}.json` - Member details
- `/{congress}/{chamber}/votes/recent.json` - Recent votes
- `/members/{member-id}/votes.json` - Member voting record

**Rate Limits:**
- 5,000 requests/day (free tier)
- Implement caching strategy

**Example Usage:**
```javascript
import propublicaApi from './src/services/propublicaApi';

// Get recent bills
const bills = await propublicaApi.getRecentBills(118, 'house');

// Get member details
const member = await propublicaApi.getMemberDetails('B001298');

// Get recent votes
const votes = await propublicaApi.getRecentVotes(118, 'senate');
```

**Bill Response Format:**
```javascript
{
  bill_id: "hr1-118",
  number: "H.R.1",
  title: "For the People Act of 2021",
  sponsor_name: "John Sarbanes",
  sponsor_state: "MD",
  sponsor_party: "D",
  introduced_date: "2021-01-04",
  latest_major_action_date: "2021-03-03",
  latest_major_action: "Received in the Senate...",
  committees: "House Administration",
  govtrack_url: "https://www.govtrack.us/congress/bills/118/hr1",
  congressdotgov_url: "https://www.congress.gov/bill/118th-congress/house-bill/1"
}
```

### 3. Congress.gov API

**Service:** `src/services/congressApi.js`

**Purpose:** Detailed legislative information

**Endpoints Used:**
- `/bill/{congress}` - List bills
- `/bill/{congress}/{type}/{number}` - Bill details
- `/bill/{congress}/{type}/{number}/actions` - Bill actions
- `/member/{bioguideId}` - Member information

**Rate Limits:**
- TBD (check current limits)
- Use responsibly

**Example Usage:**
```javascript
import congressApi from './src/services/congressApi';

// Get bills
const bills = await congressApi.getBills(118, 'hr');

// Get bill details
const bill = await congressApi.getBillDetails(118, 'hr', 1);

// Search bills
const results = await congressApi.searchBills('climate change');
```

### 4. n8n Backend Service

**Service:** `src/services/n8nBackend.js`

**Purpose:** Aggregate and cache data from multiple sources

**Endpoints:**
- `/webhook/representatives` - Aggregated rep data
- `/webhook/bills` - Bills from multiple sources
- `/webhook/votes` - Voting records
- `/webhook/news` - News aggregation
- `/webhook/contact` - Contact logging

**Example Usage:**
```javascript
import n8nBackend from './src/services/n8nBackend';

// Get aggregated representatives
const reps = await n8nBackend.getRepresentatives({
  latitude: 37.7749,
  longitude: -122.4194
});

// Get bills with caching
const bills = await n8nBackend.getBills({
  congress: 118,
  limit: 20
});

// Log contact
await n8nBackend.sendContact({
  representativeId: 'uuid',
  type: 'email',
  subject: 'Healthcare Reform',
  message: 'I support...'
});
```

## Error Handling

All services implement consistent error handling:

```javascript
try {
  const data = await service.method();
  // Use data
} catch (error) {
  if (error.response) {
    // API returned error response
    console.error('API Error:', error.response.status);
  } else if (error.request) {
    // No response received
    console.error('Network Error:', error.message);
  } else {
    // Other error
    console.error('Error:', error.message);
  }
  // Show user-friendly message
  Alert.alert('Error', 'Failed to fetch data');
}
```

## Caching Strategy

### Client-Side Caching (Context API)
```javascript
// Representatives cached per location
// Bills cached for session
// News cached for 15 minutes
```

### Server-Side Caching (PostgreSQL)
```sql
-- Representatives: 24 hours
-- Bills: 1 hour
-- Votes: 1 hour
-- News: 30 minutes
```

## Rate Limiting

### Implementation
```javascript
class RateLimiter {
  constructor(maxRequests, windowMs) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
    this.requests = [];
  }
  
  async throttle() {
    const now = Date.now();
    this.requests = this.requests.filter(
      time => now - time < this.windowMs
    );
    
    if (this.requests.length >= this.maxRequests) {
      const waitTime = this.windowMs - (now - this.requests[0]);
      await new Promise(resolve => setTimeout(resolve, waitTime));
    }
    
    this.requests.push(now);
  }
}
```

## API Key Security

### Best Practices
1. Never commit API keys to git
2. Use environment variables
3. Rotate keys periodically
4. Monitor usage and quotas
5. Implement key restrictions (IP, domains)

### Storage
```javascript
// .env file (never commit)
GOOGLE_CIVIC_API_KEY=your_key

// Access in code
const apiKey = process.env.GOOGLE_CIVIC_API_KEY;
```

## Testing API Integration

### Manual Testing
```bash
# Test Google Civic API
curl "https://www.googleapis.com/civicinfo/v2/representatives?address=94102&key=YOUR_KEY"

# Test ProPublica API
curl "https://api.propublica.org/congress/v1/118/house/bills/introduced.json" \
  -H "X-API-Key: YOUR_KEY"

# Test Congress.gov API
curl "https://api.congress.gov/v3/bill/118?api_key=YOUR_KEY"
```

### Automated Testing
```javascript
describe('API Services', () => {
  test('fetches representatives', async () => {
    const reps = await googleCivicApi.getRepresentativesByCoordinates(
      37.7749, -122.4194
    );
    expect(reps).toBeInstanceOf(Array);
    expect(reps.length).toBeGreaterThan(0);
  });
  
  test('handles API errors', async () => {
    await expect(
      propublicaApi.getMemberDetails('invalid-id')
    ).rejects.toThrow();
  });
});
```

## Monitoring and Logging

### Track API Usage
```javascript
const apiMetrics = {
  requests: 0,
  errors: 0,
  averageResponseTime: 0
};

async function monitoredRequest(apiCall) {
  const start = Date.now();
  apiMetrics.requests++;
  
  try {
    const result = await apiCall();
    const duration = Date.now() - start;
    apiMetrics.averageResponseTime = 
      (apiMetrics.averageResponseTime + duration) / 2;
    return result;
  } catch (error) {
    apiMetrics.errors++;
    throw error;
  }
}
```

## Future Improvements

1. **GraphQL Layer:** Unify multiple APIs
2. **WebSocket Support:** Real-time updates
3. **Offline Mode:** Enhanced caching
4. **Request Batching:** Reduce API calls
5. **Service Worker:** Background sync
6. **Analytics:** Track popular queries
7. **A/B Testing:** Optimize API usage

## Resources

- [Google Civic API Docs](https://developers.google.com/civic-information)
- [ProPublica API Docs](https://projects.propublica.org/api-docs/congress-api/)
- [Congress.gov API Docs](https://api.congress.gov/)
- [n8n Documentation](https://docs.n8n.io/)

## Support

For API-related issues:
1. Check API status pages
2. Verify API keys and quotas
3. Review error logs
4. Test with sample requests
5. Contact API support if needed
