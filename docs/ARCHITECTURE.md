# UGOV Architecture Documentation

## Overview

UGOV is a React Native civic engagement application built with Expo, featuring interactive maps, representative tracking, bill monitoring, and one-tap communication with elected officials.

## Tech Stack

### Frontend (Mobile App)
- **Framework:** React Native with Expo SDK 54
- **Navigation:** React Navigation v7 (Stack & Bottom Tabs)
- **State Management:** Context API
- **Maps:** React Native Maps (with Mapbox support)
- **Location:** Expo Location
- **UI Components:** React Native core components + Ionicons

### Backend
- **API Orchestration:** n8n workflows
- **Database:** PostgreSQL
- **API Integrations:**
  - Google Civic Information API
  - ProPublica Congress API
  - Congress.gov API

## Project Structure

```
UGOV/
├── src/
│   ├── components/          # Reusable UI components
│   ├── screens/            # Screen components
│   │   ├── MapScreen.js
│   │   ├── RepresentativesScreen.js
│   │   ├── RepresentativeDetailScreen.js
│   │   ├── BillsScreen.js
│   │   ├── BillDetailScreen.js
│   │   ├── NewsScreen.js
│   │   └── ProfileScreen.js
│   ├── navigation/         # Navigation configuration
│   │   └── AppNavigator.js
│   ├── context/           # Context API state management
│   │   └── AppContext.js
│   ├── services/          # API service layer
│   │   ├── googleCivicApi.js
│   │   ├── propublicaApi.js
│   │   ├── congressApi.js
│   │   └── n8nBackend.js
│   ├── utils/             # Utility functions
│   │   └── helpers.js
│   └── config/            # Configuration files
│       └── api.js
├── database/              # PostgreSQL schema
│   └── schema.sql
├── n8n-workflows/         # n8n workflow definitions
│   └── README.md
├── docs/                  # Documentation
│   └── ARCHITECTURE.md
├── assets/               # Images, fonts, etc.
├── App.js               # Root component
└── package.json
```

## Component Architecture

### Navigation Hierarchy

```
TabNavigator (Bottom Tabs)
├── Map Tab
│   └── MapStack
│       ├── MapView
│       └── RepresentativeDetail
├── Representatives Tab
│   └── RepresentativesStack
│       ├── RepresentativesList
│       └── RepresentativeDetail
├── Bills Tab
│   └── BillsStack
│       ├── BillsList
│       └── BillDetail
├── News Tab
│   └── NewsStack
│       └── NewsFeed
└── Profile Tab
    └── ProfileStack
        └── ProfileView
```

### State Management

**Context API Structure:**
- `AppContext`: Global application state
- `AppProvider`: Wraps entire app
- `useApp()`: Custom hook to access state

**State Shape:**
```javascript
{
  user: {
    location: { latitude, longitude },
    address: string
  },
  representatives: [],
  bills: [],
  votes: [],
  news: [],
  selectedRepresentative: object,
  selectedBill: object,
  loading: {
    representatives: boolean,
    bills: boolean,
    votes: boolean,
    news: boolean
  },
  error: string | null
}
```

## API Integration Layer

### Service Architecture

Each API has a dedicated service class:

1. **GoogleCivicApiService**
   - Fetches representatives by location
   - Provides voter information
   - Formats data for app consumption

2. **ProPublicaApiService**
   - Retrieves bills and votes
   - Fetches member details
   - Provides voting records

3. **CongressApiService**
   - Detailed bill information
   - Bill actions and amendments
   - Member data from Congress.gov

4. **N8nBackendService**
   - Aggregates data from multiple sources
   - Caches frequently accessed data
   - Handles custom workflows

### Data Flow

```
User Action
    ↓
Screen Component
    ↓
Context Dispatch (Loading State)
    ↓
API Service Call
    ↓
External API / n8n Backend
    ↓
Data Processing
    ↓
Context Dispatch (Update State)
    ↓
Component Re-render
```

## Features Implementation

### 1. Interactive Map
- **Location:** `src/screens/MapScreen.js`
- **Features:**
  - Shows user's current location
  - Displays representative markers
  - Interactive map controls
  - Integration with location services

### 2. Representative Profiles
- **Locations:** 
  - `src/screens/RepresentativesScreen.js`
  - `src/screens/RepresentativeDetailScreen.js`
- **Features:**
  - List of representatives by location
  - Detailed contact information
  - Social media links
  - One-tap communication (call, email, website)

### 3. Bill Monitoring
- **Locations:**
  - `src/screens/BillsScreen.js`
  - `src/screens/BillDetailScreen.js`
- **Features:**
  - Browse recent bills
  - Search functionality
  - Bill tracking/bookmarking
  - Detailed bill information
  - Links to external resources

### 4. News Feed
- **Location:** `src/screens/NewsScreen.js`
- **Features:**
  - Aggregated government news
  - Pull-to-refresh
  - External link opening

### 5. One-Tap Communication
- **Implementation:** `RepresentativeDetailScreen.js`
- **Features:**
  - Direct phone call
  - Email composition
  - Website opening
  - Social media links

## Database Schema

### Key Tables
- `users`: User accounts and preferences
- `representatives`: Cached representative data
- `bills`: Bill information
- `votes`: Voting records
- `news_articles`: News content
- `user_tracked_bills`: User's tracked bills
- `contact_log`: Contact history

See `database/schema.sql` for complete schema.

## n8n Backend Workflows

### Webhook Endpoints
- `/webhook/representatives`: Representative data aggregation
- `/webhook/bills`: Bill information
- `/webhook/votes`: Voting records
- `/webhook/news`: News aggregation
- `/webhook/contact`: Contact logging

### Scheduled Jobs
- Daily data sync (2 AM)
- Cache refresh
- News updates

See `n8n-workflows/README.md` for details.

## Security Considerations

1. **API Keys:** Stored in environment variables
2. **Location Data:** Requested with user permission
3. **Data Privacy:** No personal data stored without consent
4. **HTTPS:** All API calls use secure connections
5. **Input Validation:** All user inputs sanitized

## Performance Optimizations

1. **Data Caching:** 
   - Representatives cached per location
   - Bills cached in state
   - PostgreSQL backend cache

2. **Lazy Loading:**
   - Lists use FlatList for virtualization
   - Images loaded on demand

3. **API Rate Limiting:**
   - Requests throttled
   - Cached responses used when possible

4. **State Updates:**
   - Batched updates via Context
   - Memoization where appropriate

## Development Workflow

1. **Start Development Server:**
   ```bash
   npm start
   ```

2. **Run on Device:**
   ```bash
   npm run android  # Android
   npm run ios      # iOS (macOS only)
   npm run web      # Web browser
   ```

3. **Environment Setup:**
   - Copy `.env.example` to `.env`
   - Add API keys
   - Configure n8n backend URL

## Testing Strategy

- **Unit Tests:** Service layer functions
- **Integration Tests:** API integrations
- **E2E Tests:** Critical user flows
- **Manual Testing:** UI/UX validation

## Deployment

### Mobile App
1. Build with Expo EAS
2. Submit to App Store / Play Store
3. Configure over-the-air updates

### Backend
1. Deploy n8n instance
2. Set up PostgreSQL database
3. Configure API credentials
4. Enable SSL/HTTPS

## Future Enhancements

1. **Push Notifications:** Bill updates, vote alerts
2. **User Authentication:** Personalized experience
3. **Bill Voting:** Express opinion on legislation
4. **Community Features:** Discussion forums
5. **Calendar Integration:** Event reminders
6. **Offline Support:** Cached data access
7. **Dark Mode:** Theme support
8. **Accessibility:** Enhanced screen reader support

## Contributing

See CONTRIBUTING.md for guidelines.

## License

See LICENSE file for details.
