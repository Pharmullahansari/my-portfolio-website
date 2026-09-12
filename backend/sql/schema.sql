-- ============================================================
-- Production Schema for Portfolio Contact Form
-- Compatible with: PostgreSQL 12+, Neon, Supabase, Render, Railway
-- ============================================================

-- Optional: Enable pgcrypto extension for gen_random_uuid() in older PG versions if needed
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Create contact_messages table
CREATE TABLE IF NOT EXISTS contact_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(30),
    subject VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    ip_address VARCHAR(45),
    user_agent TEXT,
    status VARCHAR(20) NOT NULL DEFAULT 'unread' CHECK (status IN ('unread', 'read', 'replied', 'archived', 'spam')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Performance Indexes for dashboard/querying
CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at ON contact_messages (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contact_messages_email ON contact_messages (email);
CREATE INDEX IF NOT EXISTS idx_contact_messages_status ON contact_messages (status);

-- Comments for database documentation
COMMENT ON TABLE contact_messages IS 'Stores visitor submissions from the portfolio contact form';
COMMENT ON COLUMN contact_messages.id IS 'Unique identifier (UUID v4)';
COMMENT ON COLUMN contact_messages.name IS 'Visitor full name';
COMMENT ON COLUMN contact_messages.email IS 'Visitor email address';
COMMENT ON COLUMN contact_messages.subject IS 'Message subject';
COMMENT ON COLUMN contact_messages.message IS 'Message body text';
COMMENT ON COLUMN contact_messages.ip_address IS 'Client IP address for audit and abuse prevention';
COMMENT ON COLUMN contact_messages.status IS 'Status lifecycle: unread, read, replied, archived, spam';
COMMENT ON COLUMN contact_messages.created_at IS 'Timestamp of message submission in UTC';
