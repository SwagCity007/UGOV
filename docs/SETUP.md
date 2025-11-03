# UGOV Setup Guide

Complete step-by-step guide to set up the UGOV civic engagement platform.

## Table of Contents
1. [Mobile App Setup](#mobile-app-setup)
2. [API Keys Setup](#api-keys-setup)
3. [Database Setup](#database-setup)
4. [n8n Backend Setup](#n8n-backend-setup)
5. [Testing](#testing)
6. [Troubleshooting](#troubleshooting)

---

## Mobile App Setup

### Step 1: Install Prerequisites

**Install Node.js and npm:**
```bash
# Download from https://nodejs.org/ (LTS version recommended)
node --version  # Should be 18.x or higher
npm --version   # Should be 9.x or higher
```

**Install Expo CLI:**
```bash
npm install -g expo-cli
```

**Install Git:**
```bash
# Download from https://git-scm.com/
git --version
```

### Step 2: Clone Repository

```bash
git clone https://github.com/SwagCity007/UGOV.git
cd UGOV
```

### Step 3: Install Dependencies

```bash
npm install
```

This will install all required packages including:
- React Native and Expo
- React Navigation
- React Native Maps
- Axios for API calls
- And other dependencies

### Step 4: Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with your API keys (see next section).

### Step 5: Start Development Server

```bash
npm start
```

This will:
- Start the Expo development server
- Open Expo DevTools in your browser
- Display a QR code for mobile testing

### Step 6: Run on Device/Emulator

**Option A - Physical Device:**
1. Install Expo Go app on your phone
2. Scan the QR code from the terminal

**Option B - iOS Simulator (macOS only):**
```bash
npm run ios
```

**Option C - Android Emulator:**
1. Install Android Studio
2. Set up Android Virtual Device (AVD)
3. Run:
```bash
npm run android
```

**Option D - Web Browser:**
```bash
npm run web
```

---

## API Keys Setup

### Google Civic Information API

1. **Go to Google Cloud Console:**
   - Visit: https://console.cloud.google.com/

2. **Create/Select Project:**
   - Click "Select a project" → "New Project"
   - Name: "UGOV" or similar
   - Click "Create"

3. **Enable API:**
   - Go to "APIs & Services" → "Library"
   - Search for "Google Civic Information API"
   - Click on it and click "Enable"

4. **Create Credentials:**
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "API Key"
   - Copy the API key

5. **Add to .env:**
   ```
   GOOGLE_CIVIC_API_KEY=your_key_here
   ```

### ProPublica Congress API

1. **Register:**
   - Visit: https://www.propublica.org/datastore/api/propublica-congress-api
   - Click "Request an API Key"
   - Fill out the form

2. **Receive Key:**
   - Check your email for the API key
   - Usually arrives within a few minutes

3. **Add to .env:**
   ```
   PROPUBLICA_API_KEY=your_key_here
   ```

### Congress.gov API

1. **Sign Up:**
   - Visit: https://api.congress.gov/sign-up/
   - Fill out the registration form
   - Agree to terms

2. **Receive Key:**
   - Check your email for confirmation
   - API key will be provided

3. **Add to .env:**
   ```
   CONGRESS_API_KEY=your_key_here
   ```

### Mapbox (Optional for enhanced maps)

1. **Sign Up:**
   - Visit: https://www.mapbox.com/
   - Click "Sign up"

2. **Get Access Token:**
   - Go to your account page
   - Copy the "Default public token"

3. **Add to .env:**
   ```
   MAPBOX_ACCESS_TOKEN=your_token_here
   ```

---

## Database Setup

### Step 1: Install PostgreSQL

**macOS:**
```bash
brew install postgresql
brew services start postgresql
```

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

**Windows:**
- Download installer from https://www.postgresql.org/download/windows/
- Run installer and follow wizard
- Remember the password you set for postgres user

### Step 2: Create Database

```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE ugov;

# Exit
\q
```

### Step 3: Apply Schema

```bash
psql -U postgres -d ugov -f database/schema.sql
```

### Step 4: Verify Installation

```bash
psql -U postgres -d ugov

# List tables
\dt

# Should see: users, representatives, bills, votes, etc.
```

### Step 5: Configure Connection

Update `.env`:
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ugov
DB_USER=postgres
DB_PASSWORD=your_password_here
```

---

## n8n Backend Setup

### Step 1: Install n8n

**Option A - Using npm (recommended):**
```bash
npm install -g n8n
```

**Option B - Using Docker:**
```bash
docker run -it --rm \
  --name n8n \
  -p 5678:5678 \
  -v ~/.n8n:/home/node/.n8n \
  n8nio/n8n
```

### Step 2: Start n8n

```bash
n8n start
```

Access n8n at: http://localhost:5678

### Step 3: Configure PostgreSQL Connection

1. In n8n, go to "Credentials"
2. Click "Add Credential"
3. Select "Postgres"
4. Fill in:
   - Host: localhost
   - Database: ugov
   - User: postgres
   - Password: your_password
   - Port: 5432
5. Click "Save"

### Step 4: Create Workflows

Follow the guide in `n8n-workflows/README.md` to create:
- Representatives Workflow
- Bills Workflow
- Votes Workflow
- News Workflow
- Contact Workflow
- Data Sync Workflow (scheduled)

### Step 5: Configure Webhooks

For each workflow, create webhook triggers:
1. Add "Webhook" node
2. Set HTTP Method to POST
3. Set path (e.g., `/webhook/representatives`)
4. Save and activate workflow

### Step 6: Test Webhooks

```bash
# Test representatives endpoint
curl -X POST http://localhost:5678/webhook/representatives \
  -H "Content-Type: application/json" \
  -d '{"latitude": 37.7749, "longitude": -122.4194}'
```

### Step 7: Update App Configuration

In `.env`:
```
N8N_BACKEND_URL=http://localhost:5678
```

For production, use your deployed n8n URL.

---

## Testing

### Test Mobile App

1. **Location Services:**
   - Grant location permission when prompted
   - Verify your location appears on map
   - Check that representatives load

2. **Representatives Screen:**
   - Navigate to Representatives tab
   - Verify list loads
   - Tap a representative to view details
   - Test one-tap communication features

3. **Bills Screen:**
   - Navigate to Bills tab
   - Verify bills load
   - Test search functionality
   - View bill details
   - Test tracking feature

4. **News Screen:**
   - Navigate to News tab
   - Verify news articles load
   - Test pull-to-refresh
   - Tap article to open link

5. **Profile Screen:**
   - Navigate to Profile tab
   - Verify location info displays
   - Test settings options

### Test API Integration

Create a test file `test-api.js`:

```javascript
const googleCivicApi = require('./src/services/googleCivicApi').default;
const propublicaApi = require('./src/services/propublicaApi').default;

async function testAPIs() {
  try {
    // Test Google Civic API
    const reps = await googleCivicApi.getRepresentativesByCoordinates(
      37.7749, -122.4194
    );
    console.log('Representatives:', reps.length);

    // Test ProPublica API
    const bills = await propublicaApi.getRecentBills();
    console.log('Bills:', bills.length);

  } catch (error) {
    console.error('API Test Failed:', error);
  }
}

testAPIs();
```

Run:
```bash
node test-api.js
```

---

## Troubleshooting

### Common Issues

**Issue: "Module not found" error**
```bash
# Solution: Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm start -- --clear
```

**Issue: Location permission denied**
- iOS: Settings → Privacy → Location Services → Expo Go → While Using
- Android: Settings → Apps → Expo → Permissions → Location → Allow

**Issue: API calls failing**
- Verify API keys in `.env`
- Check API key validity and rate limits
- Ensure internet connection
- Check API documentation for endpoint changes

**Issue: n8n webhooks not working**
- Verify n8n is running (`http://localhost:5678`)
- Check workflow is activated
- Verify webhook paths match configuration
- Check n8n execution logs for errors

**Issue: Database connection failed**
- Verify PostgreSQL is running
- Check credentials in `.env`
- Ensure database `ugov` exists
- Check firewall settings

**Issue: Maps not displaying**
- Android: Ensure Google Maps API is enabled
- iOS: Check location permissions
- Verify react-native-maps installation
- Clear cache and rebuild

**Issue: Build errors on iOS**
```bash
cd ios
pod install
cd ..
npm run ios
```

**Issue: Android build fails**
```bash
cd android
./gradlew clean
cd ..
npm run android
```

### Getting Help

1. Check error logs in terminal
2. Search GitHub issues
3. Review React Native documentation
4. Check Expo documentation
5. Open a new issue with:
   - Error message
   - Steps to reproduce
   - Platform (iOS/Android/Web)
   - Environment details

---

## Production Deployment

### Mobile App

1. **Build with EAS:**
```bash
npm install -g eas-cli
eas login
eas build --platform ios
eas build --platform android
```

2. **Submit to Stores:**
```bash
eas submit --platform ios
eas submit --platform android
```

### Backend

1. **Deploy n8n:**
   - Use n8n Cloud (easiest)
   - Deploy to VPS with Docker
   - Use managed service (Railway, Render, etc.)

2. **Deploy PostgreSQL:**
   - Use managed service (AWS RDS, DigitalOcean, etc.)
   - Ensure secure connection
   - Set up backups

3. **Update Configuration:**
   - Set production API keys
   - Use HTTPS for all endpoints
   - Configure CORS properly
   - Enable rate limiting

4. **Security:**
   - Use environment variables
   - Never commit API keys
   - Enable SSL/TLS
   - Implement authentication

---

## Next Steps

After setup:
1. Customize app branding
2. Add analytics
3. Configure push notifications
4. Set up error tracking (Sentry)
5. Implement authentication
6. Add more features

Refer to [ARCHITECTURE.md](ARCHITECTURE.md) for detailed technical documentation.
