# n8n Backend Workflows

This directory contains n8n workflow definitions for the UGOV backend.

## Overview

n8n is used as the backend orchestration layer to:
- Aggregate data from multiple government APIs
- Cache data in PostgreSQL
- Process and transform data
- Handle webhooks from the mobile app
- Schedule periodic data updates

## Required Workflows

### 1. Representatives Workflow
**Webhook:** `/webhook/representatives`

**Purpose:** Fetch and aggregate representative data from Google Civic API and ProPublica

**Nodes:**
1. Webhook Trigger (POST)
2. Extract location/address from request
3. Call Google Civic API
4. Call ProPublica API for additional details
5. Merge and format data
6. Cache in PostgreSQL
7. Return response

### 2. Bills Workflow
**Webhook:** `/webhook/bills`

**Purpose:** Fetch recent bills from Congress.gov and ProPublica

**Nodes:**
1. Webhook Trigger (POST)
2. Extract query parameters
3. Call Congress.gov API
4. Call ProPublica API
5. Merge and deduplicate
6. Cache in PostgreSQL
7. Return formatted response

### 3. Votes Workflow
**Webhook:** `/webhook/votes`

**Purpose:** Fetch voting records for bills and representatives

**Nodes:**
1. Webhook Trigger (POST)
2. Extract member ID or bill ID
3. Call ProPublica API
4. Format vote data
5. Cache in PostgreSQL
6. Return response

### 4. News Workflow
**Webhook:** `/webhook/news`

**Purpose:** Aggregate news from multiple sources

**Nodes:**
1. Webhook Trigger (POST)
2. Call RSS feeds (C-SPAN, Congress.gov news, etc.)
3. Filter and categorize
4. Store in PostgreSQL
5. Return recent articles

### 5. Contact Workflow
**Webhook:** `/webhook/contact`

**Purpose:** Log and process contact attempts

**Nodes:**
1. Webhook Trigger (POST)
2. Validate contact data
3. Log to PostgreSQL contact_log table
4. Send confirmation
5. Optional: Create notification for user

### 6. Data Sync Workflow (Scheduled)
**Trigger:** Cron (daily at 2 AM)

**Purpose:** Refresh cached data

**Nodes:**
1. Schedule Trigger
2. Fetch latest bills
3. Update representative data
4. Fetch recent votes
5. Update news articles
6. Clean old cache entries

## Setup Instructions

### Prerequisites
- n8n installed and running
- PostgreSQL database with schema applied
- API keys for:
  - Google Civic Information API
  - ProPublica Congress API
  - Congress.gov API

### Installation

1. Import workflow JSON files into n8n
2. Configure credentials for each API
3. Set up PostgreSQL connection
4. Activate all workflows
5. Test webhooks with sample requests

### Environment Variables

Set these in n8n:

```
GOOGLE_CIVIC_API_KEY=your_key_here
PROPUBLICA_API_KEY=your_key_here
CONGRESS_API_KEY=your_key_here
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=ugov
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_password
```

## Testing

Test each webhook endpoint:

```bash
# Test representatives endpoint
curl -X POST http://localhost:5678/webhook/representatives \
  -H "Content-Type: application/json" \
  -d '{"latitude": 37.7749, "longitude": -122.4194}'

# Test bills endpoint
curl -X POST http://localhost:5678/webhook/bills \
  -H "Content-Type: application/json" \
  -d '{"congress": 118, "chamber": "house"}'

# Test votes endpoint
curl -X POST http://localhost:5678/webhook/votes \
  -H "Content-Type: application/json" \
  -d '{"memberId": "B001298"}'

# Test news endpoint
curl -X POST http://localhost:5678/webhook/news \
  -H "Content-Type: application/json" \
  -d '{"limit": 10}'

# Test contact endpoint
curl -X POST http://localhost:5678/webhook/contact \
  -H "Content-Type: application/json" \
  -d '{"representativeId": "uuid", "type": "email", "subject": "Test"}'
```

## Workflow Files

Create these JSON files in this directory:
- `representatives-workflow.json`
- `bills-workflow.json`
- `votes-workflow.json`
- `news-workflow.json`
- `contact-workflow.json`
- `data-sync-workflow.json`

## Monitoring

- Enable execution logs in n8n
- Monitor webhook response times
- Set up error notifications
- Track API rate limits

## Security

- Use API keys securely
- Implement rate limiting on webhooks
- Validate all incoming requests
- Sanitize data before database insertion
- Use HTTPS in production
