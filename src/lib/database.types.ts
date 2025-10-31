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
      emissions: {
        Row: {
          id: string
          user_id: string
          month: string
          value: number
          timestamp: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          month: string
          value: number
          timestamp?: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          month?: string
          value?: number
          timestamp?: string
          created_at?: string
        }
      }
      conversion_factors: {
        Row: {
          id: string
          level1: string
          level2: string
          level3: string | null
          level4: string | null
          uom_value: string
          conversion_factor: number
          description: string
          created_at: string
        }
        Insert: {
          id?: string
          level1: string
          level2: string
          level3?: string | null
          level4?: string | null
          uom_value: string
          conversion_factor: number
          description: string
          created_at?: string
        }
        Update: {
          id?: string
          level1?: string
          level2?: string
          level3?: string | null
          level4?: string | null
          uom_value?: string
          conversion_factor?: number
          description?: string
          created_at?: string
        }
      }
      user_profiles: {
        Row: {
          id: string
          user_id: string
          company_name: string
          industry: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          company_name: string
          industry?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          company_name?: string
          industry?: string | null
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}