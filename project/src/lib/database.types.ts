export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      chats: {
        Row: {
          id: string
          user_id: string
          title: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          created_at?: string
          updated_at?: string
        }
      }
      messages: {
        Row: {
          id: string
          chat_id: string
          user_id: string
          role: 'user' | 'assistant'
          content: string
          created_at: string
        }
        Insert: {
          id?: string
          chat_id: string
          user_id: string
          role: 'user' | 'assistant'
          content: string
          created_at?: string
        }
        Update: {
          id?: string
          chat_id?: string
          user_id?: string
          role?: 'user' | 'assistant'
          content?: string
          created_at?: string
        }
      }
      documents: {
        Row: {
          id: string
          user_id: string
          document_type: string
          title: string
          content: string
          metadata: Json
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          document_type: string
          title: string
          content: string
          metadata?: Json
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          document_type?: string
          title?: string
          content?: string
          metadata?: Json
          created_at?: string
        }
      }
      law_info: {
        Row: {
          id: string
          title: string
          description: string
          category: string
          keywords: string[]
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          description: string
          category: string
          keywords?: string[]
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string
          category?: string
          keywords?: string[]
          created_at?: string
        }
      }
    }
  }
}
