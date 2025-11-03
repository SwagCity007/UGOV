# UGOV - Civic Engagement Platform

A mobile-first civic engagement platform providing real-time representative tracking, policy monitoring, and direct constituent communication tools across federal, state, and local government levels.

## Features

### 🗺️ Interactive Map
- Real-time location tracking
- Representative markers by location
- Interactive map controls using React Native Maps

### 👥 Representative Profiles
- Comprehensive contact information
- Office details and party affiliation
- Social media links
- **One-tap communication:**
  - Direct phone calls
  - Email composition
  - Website access
  - Social media profiles

### 📜 Bill Monitoring & Policy Tracker
- Browse recent federal legislation
- Search bills by keyword
- Track bills of interest
- Detailed bill information including:
  - Sponsor details
  - Committee assignments
  - Latest actions
  - Voting records
  - Links to Congress.gov and GovTrack

### 📰 News Feed
- Aggregated government news
- Pull-to-refresh functionality
- Links to full articles

### ⚙️ User Profile
- Location settings
- Notification preferences
- Tracked bills management

## Tech Stack

### Frontend
- **Framework:** React Native (Expo SDK 54)
- **Navigation:** React Navigation v7 (Stack & Bottom Tabs)
- **State Management:** Context API
- **Maps:** React Native Maps
- **Location:** Expo Location
- **UI:** React Native Core Components + Ionicons

### Backend
- **API Orchestration:** n8n workflows
- **Database:** PostgreSQL
- **APIs:**
  - Google Civic Information API
  - ProPublica Congress API
  - Congress.gov API

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Expo CLI
- iOS Simulator (macOS) or Android Emulator
- PostgreSQL (for backend)
- n8n (for backend workflows)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/SwagCity007/UGOV.git
   cd UGOV
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your API keys:
   ```
   GOOGLE_CIVIC_API_KEY=your_key_here
   PROPUBLICA_API_KEY=your_key_here
   CONGRESS_API_KEY=your_key_here
   N8N_BACKEND_URL=http://localhost:5678
   MAPBOX_ACCESS_TOKEN=your_token_here
   ```

4. **Set up the database:**
   ```bash
   psql -U postgres -d ugov -f database/schema.sql
   ```

5. **Configure n8n workflows:**
   - See `n8n-workflows/README.md` for setup instructions

### Running the App

**Start the development server:**
```bash
npm start
```

**Run on specific platform:**
```bash
npm run android  # Android
npm run ios      # iOS (macOS required)
npm run web      # Web browser
```

## API Keys

### Google Civic Information API
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable "Google Civic Information API"
4. Create credentials (API Key)
5. Add key to `.env`

### ProPublica Congress API
1. Register at [ProPublica Data Store](https://www.propublica.org/datastore/api/propublica-congress-api)
2. Receive API key via email
3. Add key to `.env`

### Congress.gov API
1. Sign up at [Congress.gov API](https://api.congress.gov/sign-up/)
2. Receive API key via email
3. Add key to `.env`

### Mapbox (Optional)
1. Sign up at [Mapbox](https://www.mapbox.com/)
2. Get access token
3. Add token to `.env`

## Project Structure

```
UGOV/
├── src/
│   ├── components/          # Reusable UI components
│   ├── screens/            # Screen components
│   ├── navigation/         # Navigation configuration
│   ├── context/           # Context API state management
│   ├── services/          # API service layer
│   ├── utils/             # Utility functions
│   └── config/            # Configuration files
├── database/              # PostgreSQL schema
├── n8n-workflows/         # n8n workflow definitions
├── docs/                  # Documentation
├── assets/               # Images, fonts, etc.
├── App.js               # Root component
└── package.json
```

## Documentation

- [Architecture Documentation](docs/ARCHITECTURE.md)
- [n8n Workflows Setup](n8n-workflows/README.md)
- [Database Schema](database/schema.sql)

## Features in Detail

### One-Tap Communication
The app provides seamless communication with elected officials:
- **Call:** Direct dial with one tap
- **Email:** Opens email client with representative's address
- **Website:** Opens official website in browser
- **Social Media:** Links to Twitter, Facebook, YouTube profiles

### Bill Tracking
- Search bills by keyword
- View detailed bill information
- Track important legislation
- See sponsor and cosponsor information
- View voting records
- Access official government links

### Representative Information
- Federal, state, and local representatives
- Complete contact information
- Office locations
- Party affiliations
- Social media presence
- Current terms and roles

## Development

### State Management
The app uses Context API for global state management:
```javascript
import { useApp } from './src/context/AppContext';

const { state, dispatch } = useApp();
```

### Adding New Features
1. Create screen component in `src/screens/`
2. Add service methods in `src/services/`
3. Update Context if needed
4. Add navigation route
5. Update documentation

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Google Civic Information API
- ProPublica Congress API
- Congress.gov API
- React Native and Expo teams
- n8n automation platform

## Contact

For questions or support, please open an issue on GitHub.

## Roadmap

- [ ] Push notifications for bill updates
- [ ] User authentication and profiles
- [ ] Bill voting/opinion sharing
- [ ] Community discussion forums
- [ ] Calendar integration for hearings
- [ ] Offline mode support
- [ ] Dark mode theme
- [ ] Enhanced accessibility features
