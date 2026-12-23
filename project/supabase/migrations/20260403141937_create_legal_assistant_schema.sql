/*
  # AI Legal Assistant Database Schema

  ## Overview
  This migration sets up the complete database schema for the AI Legal Assistant application,
  including tables for chat history, generated documents, and legal information.

  ## New Tables
  
  ### `chats`
  Stores chat sessions for each user
  - `id` (uuid, primary key) - Unique identifier for each chat session
  - `user_id` (uuid, foreign key) - References auth.users(id)
  - `title` (text) - Chat session title
  - `created_at` (timestamptz) - When the chat was created
  - `updated_at` (timestamptz) - Last message timestamp

  ### `messages`
  Stores individual messages within chat sessions
  - `id` (uuid, primary key) - Unique identifier for each message
  - `chat_id` (uuid, foreign key) - References chats(id)
  - `user_id` (uuid, foreign key) - References auth.users(id)
  - `role` (text) - Either 'user' or 'assistant'
  - `content` (text) - Message content
  - `created_at` (timestamptz) - When the message was created

  ### `documents`
  Stores generated legal documents
  - `id` (uuid, primary key) - Unique identifier for each document
  - `user_id` (uuid, foreign key) - References auth.users(id)
  - `document_type` (text) - Type of document (complaint, rental_agreement, etc.)
  - `title` (text) - Document title
  - `content` (text) - Document content
  - `metadata` (jsonb) - Additional document metadata
  - `created_at` (timestamptz) - When the document was created

  ### `law_info`
  Stores legal information for search functionality
  - `id` (uuid, primary key) - Unique identifier
  - `title` (text) - Law or legal topic title
  - `description` (text) - Description and details
  - `category` (text) - Legal category
  - `keywords` (text array) - Search keywords
  - `created_at` (timestamptz) - When the entry was created

  ## Security
  - Enable RLS on all tables
  - Users can only access their own chats, messages, and documents
  - Law information is publicly readable
  - Only authenticated users can create chats, messages, and documents
*/

-- Create chats table
CREATE TABLE IF NOT EXISTS chats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL DEFAULT 'New Chat',
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

-- Create messages table
CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  chat_id uuid REFERENCES chats(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role text NOT NULL CHECK (role IN ('user', 'assistant')),
  content text NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL
);

-- Create documents table
CREATE TABLE IF NOT EXISTS documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  document_type text NOT NULL,
  title text NOT NULL,
  content text NOT NULL,
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now() NOT NULL
);

-- Create law_info table
CREATE TABLE IF NOT EXISTS law_info (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  keywords text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now() NOT NULL
);

-- Enable Row Level Security
ALTER TABLE chats ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE law_info ENABLE ROW LEVEL SECURITY;

-- RLS Policies for chats table
CREATE POLICY "Users can view own chats"
  ON chats FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own chats"
  ON chats FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own chats"
  ON chats FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own chats"
  ON chats FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- RLS Policies for messages table
CREATE POLICY "Users can view own messages"
  ON messages FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own messages"
  ON messages FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own messages"
  ON messages FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- RLS Policies for documents table
CREATE POLICY "Users can view own documents"
  ON documents FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own documents"
  ON documents FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own documents"
  ON documents FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own documents"
  ON documents FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- RLS Policies for law_info table (public read, admin write)
CREATE POLICY "Anyone can view law information"
  ON law_info FOR SELECT
  TO authenticated
  USING (true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_chats_user_id ON chats(user_id);
CREATE INDEX IF NOT EXISTS idx_chats_updated_at ON chats(updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_messages_chat_id ON messages(chat_id);
CREATE INDEX IF NOT EXISTS idx_messages_user_id ON messages(user_id);
CREATE INDEX IF NOT EXISTS idx_documents_user_id ON documents(user_id);
CREATE INDEX IF NOT EXISTS idx_law_info_category ON law_info(category);

-- Insert sample law information data
INSERT INTO law_info (title, description, category, keywords) VALUES
  ('Consumer Protection Act', 'The Consumer Protection Act protects consumers from unfair trade practices and provides mechanisms for redressal of consumer grievances. It covers products and services, defective goods, deficient services, and unfair trade practices.', 'Consumer Rights', ARRAY['consumer', 'protection', 'rights', 'complaints', 'defective', 'goods']),
  ('Employment Rights', 'Employment law governs the relationship between employers and employees, including contracts, wages, working conditions, discrimination, and termination. Workers have rights to fair wages, safe working conditions, and protection from unfair dismissal.', 'Employment Law', ARRAY['employment', 'labor', 'rights', 'wages', 'discrimination', 'termination']),
  ('Rental Agreements', 'Rental or lease agreements are legal contracts between landlords and tenants. They outline terms including rent amount, security deposit, duration, maintenance responsibilities, and termination conditions. Both parties have specific rights and obligations.', 'Property Law', ARRAY['rental', 'lease', 'landlord', 'tenant', 'property', 'agreement']),
  ('Intellectual Property Rights', 'Intellectual property law protects creations of the mind including patents, trademarks, copyrights, and trade secrets. It gives creators exclusive rights to their work and prevents unauthorized use or reproduction.', 'Intellectual Property', ARRAY['IP', 'copyright', 'trademark', 'patent', 'intellectual', 'property']),
  ('Non-Disclosure Agreements', 'A Non-Disclosure Agreement (NDA) is a legal contract that establishes confidential relationship between parties. It protects sensitive information from being disclosed to third parties and is commonly used in business transactions and employment.', 'Contract Law', ARRAY['NDA', 'confidentiality', 'non-disclosure', 'agreement', 'contract', 'secrets']),
  ('Small Claims Court', 'Small claims courts provide a simplified legal process for resolving disputes involving small amounts of money. Procedures are informal, attorney representation is often optional, and cases are typically resolved quickly.', 'Civil Procedure', ARRAY['small', 'claims', 'court', 'disputes', 'lawsuit', 'civil']),
  ('Power of Attorney', 'A Power of Attorney is a legal document that allows someone to act on your behalf in legal or financial matters. It can be general or limited in scope and can be effective immediately or upon specific conditions.', 'Estate Planning', ARRAY['power', 'attorney', 'agent', 'authority', 'legal', 'representation']),
  ('Marriage and Divorce Laws', 'Family law covers marriage, divorce, child custody, and support. Marriage is a legal contract with specific requirements. Divorce laws govern dissolution of marriage, property division, alimony, and child-related matters.', 'Family Law', ARRAY['marriage', 'divorce', 'family', 'custody', 'alimony', 'separation'])
ON CONFLICT DO NOTHING;