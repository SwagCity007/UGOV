-- UGOV PostgreSQL Database Schema
-- This schema supports the n8n backend workflows

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    location_lat DECIMAL(10, 8),
    location_lng DECIMAL(11, 8),
    address TEXT,
    notification_preferences JSONB DEFAULT '{}'::jsonb
);

-- Representatives table (cached data)
CREATE TABLE IF NOT EXISTS representatives (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    external_id VARCHAR(255),
    name VARCHAR(255) NOT NULL,
    office VARCHAR(255),
    party VARCHAR(100),
    level VARCHAR(50),
    state VARCHAR(2),
    district VARCHAR(10),
    phone VARCHAR(50),
    email VARCHAR(255),
    website VARCHAR(500),
    photo_url VARCHAR(500),
    address JSONB,
    social_media JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(external_id)
);

-- Bills table (cached data)
CREATE TABLE IF NOT EXISTS bills (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    bill_id VARCHAR(50) UNIQUE NOT NULL,
    bill_number VARCHAR(50),
    title TEXT,
    summary TEXT,
    sponsor_id VARCHAR(50),
    sponsor_name VARCHAR(255),
    congress INTEGER,
    chamber VARCHAR(20),
    bill_type VARCHAR(20),
    introduced_date DATE,
    latest_action_date DATE,
    latest_action TEXT,
    status VARCHAR(50),
    govtrack_url VARCHAR(500),
    congress_gov_url VARCHAR(500),
    data JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Votes table
CREATE TABLE IF NOT EXISTS votes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    vote_id VARCHAR(50) UNIQUE NOT NULL,
    chamber VARCHAR(20),
    congress INTEGER,
    session INTEGER,
    vote_number INTEGER,
    vote_date DATE,
    vote_type VARCHAR(50),
    question TEXT,
    result VARCHAR(50),
    bill_id VARCHAR(50),
    data JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (bill_id) REFERENCES bills(bill_id) ON DELETE SET NULL
);

-- Member votes table (individual representative votes)
CREATE TABLE IF NOT EXISTS member_votes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    vote_id VARCHAR(50) NOT NULL,
    representative_id UUID NOT NULL,
    position VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (vote_id) REFERENCES votes(vote_id) ON DELETE CASCADE,
    FOREIGN KEY (representative_id) REFERENCES representatives(id) ON DELETE CASCADE,
    UNIQUE(vote_id, representative_id)
);

-- News articles table
CREATE TABLE IF NOT EXISTS news_articles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    summary TEXT,
    content TEXT,
    source VARCHAR(255),
    author VARCHAR(255),
    published_date TIMESTAMP,
    url VARCHAR(500),
    image_url VARCHAR(500),
    tags TEXT[],
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User tracked bills (watchlist)
CREATE TABLE IF NOT EXISTS user_tracked_bills (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL,
    bill_id VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (bill_id) REFERENCES bills(bill_id) ON DELETE CASCADE,
    UNIQUE(user_id, bill_id)
);

-- User notifications
CREATE TABLE IF NOT EXISTS notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL,
    type VARCHAR(50),
    title VARCHAR(255),
    message TEXT,
    data JSONB,
    read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Contact log (when users contact representatives)
CREATE TABLE IF NOT EXISTS contact_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID,
    representative_id UUID NOT NULL,
    contact_type VARCHAR(50),
    subject VARCHAR(255),
    message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (representative_id) REFERENCES representatives(id) ON DELETE CASCADE
);

-- Create indexes for better query performance
CREATE INDEX idx_representatives_state ON representatives(state);
CREATE INDEX idx_representatives_level ON representatives(level);
CREATE INDEX idx_bills_congress ON bills(congress);
CREATE INDEX idx_bills_status ON bills(status);
CREATE INDEX idx_bills_introduced_date ON bills(introduced_date);
CREATE INDEX idx_votes_chamber ON votes(chamber);
CREATE INDEX idx_votes_date ON votes(vote_date);
CREATE INDEX idx_news_published_date ON news_articles(published_date);
CREATE INDEX idx_user_tracked_bills_user ON user_tracked_bills(user_id);
CREATE INDEX idx_notifications_user_read ON notifications(user_id, read);
CREATE INDEX idx_contact_log_user ON contact_log(user_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Add triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_representatives_updated_at BEFORE UPDATE ON representatives
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_bills_updated_at BEFORE UPDATE ON bills
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
