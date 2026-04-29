export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: { id: string; username: string | null; display_name: string | null; avatar_url: string | null; bio: string | null; github: string | null; website: string | null; role: string | null; created_at: string; updated_at: string }
        Insert: { id: string; username?: string | null; display_name?: string | null; avatar_url?: string | null; bio?: string | null; github?: string | null; website?: string | null; role?: string | null; created_at?: string; updated_at?: string }
        Update: { id?: string; username?: string | null; display_name?: string | null; avatar_url?: string | null; bio?: string | null; github?: string | null; website?: string | null; role?: string | null; created_at?: string; updated_at?: string }
      }
      articles: {
        Row: { id: string; author_id: string; title: string; slug: string; content: string; excerpt: string | null; cover_image: string | null; status: 'draft' | 'published'; is_pinned: boolean; view_count: number; published_at: string | null; created_at: string; updated_at: string }
        Insert: { id?: string; author_id: string; title: string; slug: string; content: string; excerpt?: string | null; cover_image?: string | null; status?: 'draft' | 'published'; is_pinned?: boolean; view_count?: number; published_at?: string | null; created_at?: string; updated_at?: string }
        Update: { id?: string; author_id?: string; title?: string; slug?: string; content?: string; excerpt?: string | null; cover_image?: string | null; status?: 'draft' | 'published'; is_pinned?: boolean; view_count?: number; published_at?: string | null; created_at?: string; updated_at?: string }
      }
      categories: {
        Row: { id: string; name: string; slug: string; description: string | null; icon: string | null; sort_order: number }
        Insert: { id?: string; name: string; slug: string; description?: string | null; icon?: string | null; sort_order?: number }
        Update: { id?: string; name?: string; slug?: string; description?: string | null; icon?: string | null; sort_order?: number }
      }
      tags: {
        Row: { id: string; name: string; slug: string }
        Insert: { id?: string; name: string; slug: string }
        Update: { id?: string; name?: string; slug?: string }
      }
      article_categories: {
        Row: { article_id: string; category_id: string }
        Insert: { article_id: string; category_id: string }
        Update: { article_id?: string; category_id?: string }
      }
      article_tags: {
        Row: { article_id: string; tag_id: string }
        Insert: { article_id: string; tag_id: string }
        Update: { article_id?: string; tag_id?: string }
      }
      comments: {
        Row: { id: string; article_id: string; author_id: string; parent_id: string | null; content: string; created_at: string }
        Insert: { id?: string; article_id: string; author_id: string; parent_id?: string | null; content: string; created_at?: string }
        Update: { id?: string; article_id?: string; author_id?: string; parent_id?: string | null; content?: string; created_at?: string }
      }
      bookmarks: {
        Row: { user_id: string; article_id: string; created_at: string }
        Insert: { user_id: string; article_id: string; created_at?: string }
        Update: { user_id?: string; article_id?: string; created_at?: string }
      }
      article_likes: {
        Row: { user_id: string; article_id: string; created_at: string }
        Insert: { user_id: string; article_id: string; created_at?: string }
        Update: { user_id?: string; article_id?: string; created_at?: string }
      }
      follows: {
        Row: { follower_id: string; following_id: string; created_at: string }
        Insert: { follower_id: string; following_id: string; created_at?: string }
        Update: { follower_id?: string; following_id?: string; created_at?: string }
      }
      submissions: {
        Row: { id: string; author_id: string; title: string; content: string; status: 'pending' | 'approved' | 'rejected'; reviewed_by: string | null; feedback: string | null; created_at: string }
        Insert: { id?: string; author_id: string; title: string; content: string; status?: 'pending' | 'approved' | 'rejected'; reviewed_by?: string | null; feedback?: string | null; created_at?: string }
        Update: { id?: string; author_id?: string; title?: string; content?: string; status?: 'pending' | 'approved' | 'rejected'; reviewed_by?: string | null; feedback?: string | null; created_at?: string }
      }
      reading_logs: {
        Row: { id: string; article_id: string; user_id: string | null; read_at: string }
        Insert: { id?: string; article_id: string; user_id?: string | null; read_at?: string }
        Update: { id?: string; article_id?: string; user_id?: string | null; read_at?: string }
      }
    }
    Views: {}
    Functions: {}
    Enums: {}
  }
}
