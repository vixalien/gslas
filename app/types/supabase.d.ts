export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json }
  | Json[]

export interface Database {
  public: {
    Tables: {
      contribution: {
        Row: {
          id: number
          initiator_id: string
          group_id: number
          reason: string | null
          amount: number
          method: string
          currency: string
          tx: string | null
          reviewed: boolean
          confirmed: boolean | null
          message: string | null
          confirmed_by_id: string | null
          confirmed_at: string | null
          deleted: boolean
          created_at: string
          needs_review: boolean
        }
        Insert: {
          id?: number
          initiator_id: string
          group_id: number
          reason?: string | null
          amount: number
          method: string
          currency: string
          tx?: string | null
          reviewed?: boolean
          confirmed?: boolean | null
          message?: string | null
          confirmed_by_id?: string | null
          confirmed_at?: string | null
          deleted?: boolean
          created_at?: string
          needs_review?: boolean
        }
        Update: {
          id?: number
          initiator_id?: string
          group_id?: number
          reason?: string | null
          amount?: number
          method?: string
          currency?: string
          tx?: string | null
          reviewed?: boolean
          confirmed?: boolean | null
          message?: string | null
          confirmed_by_id?: string | null
          confirmed_at?: string | null
          deleted?: boolean
          created_at?: string
          needs_review?: boolean
        }
      }
      deposit: {
        Row: {
          id: number
          initiator_id: string
          loan_id: number
          currency: string
          amount: number
          method: string
          reason: string | null
          confirmed: boolean | null
          needs_review: boolean
          confirmed_by: string | null
          confirmed_at: string | null
          message: string | null
          deleted: boolean
          deleted_by: string | null
          deleted_at: string | null
          created_at: string
        }
        Insert: {
          id?: number
          initiator_id: string
          loan_id: number
          currency?: string
          amount: number
          method: string
          reason?: string | null
          confirmed?: boolean | null
          needs_review?: boolean
          confirmed_by?: string | null
          confirmed_at?: string | null
          message?: string | null
          deleted?: boolean
          deleted_by?: string | null
          deleted_at?: string | null
          created_at?: string
        }
        Update: {
          id?: number
          initiator_id?: string
          loan_id?: number
          currency?: string
          amount?: number
          method?: string
          reason?: string | null
          confirmed?: boolean | null
          needs_review?: boolean
          confirmed_by?: string | null
          confirmed_at?: string | null
          message?: string | null
          deleted?: boolean
          deleted_by?: string | null
          deleted_at?: string | null
          created_at?: string
        }
      }
      group: {
        Row: {
          id: number
          name: string
          email: string | null
          phone: string | null
          province: string
          country: string
          district: string
          sector: string
          cell: string
          village: string
          created_at: string
          updated_at: string
          terminated: boolean
          terminated_at: string | null
          terminated_by_id: string | null
        }
        Insert: {
          id?: number
          name?: string
          email?: string | null
          phone?: string | null
          province?: string
          country?: string
          district?: string
          sector?: string
          cell?: string
          village?: string
          created_at?: string
          updated_at?: string
          terminated?: boolean
          terminated_at?: string | null
          terminated_by_id?: string | null
        }
        Update: {
          id?: number
          name?: string
          email?: string | null
          phone?: string | null
          province?: string
          country?: string
          district?: string
          sector?: string
          cell?: string
          village?: string
          created_at?: string
          updated_at?: string
          terminated?: boolean
          terminated_at?: string | null
          terminated_by_id?: string | null
        }
      }
      loan: {
        Row: {
          id: number
          initiator_id: string
          group_id: number
          reason: string | null
          amount: number
          currency: string
          reviewed: boolean
          message: string | null
          confirmed: boolean | null
          confirmed_by_id: string | null
          confirmed_at: string | null
          deleted: boolean
          created_at: string | null
          needs_review: boolean
          deadline: string
          monthly: boolean
          monthly_amount: number | null
          name: string
          paid: boolean
        }
        Insert: {
          id?: number
          initiator_id: string
          group_id: number
          reason?: string | null
          amount: number
          currency: string
          reviewed?: boolean
          message?: string | null
          confirmed?: boolean | null
          confirmed_by_id?: string | null
          confirmed_at?: string | null
          deleted?: boolean
          created_at?: string | null
          needs_review?: boolean
          deadline: string
          monthly?: boolean
          monthly_amount?: number | null
          name: string
          paid?: boolean
        }
        Update: {
          id?: number
          initiator_id?: string
          group_id?: number
          reason?: string | null
          amount?: number
          currency?: string
          reviewed?: boolean
          message?: string | null
          confirmed?: boolean | null
          confirmed_by_id?: string | null
          confirmed_at?: string | null
          deleted?: boolean
          created_at?: string | null
          needs_review?: boolean
          deadline?: string
          monthly?: boolean
          monthly_amount?: number | null
          name?: string
          paid?: boolean
        }
      }
      member: {
        Row: {
          id: string
          names: string
          email: string | null
          phone: string | null
          gender: string
          idcard: number | null
          group_id: number
          active: boolean
          activated_at: string | null
          activated_by_id: string | null
          terminated: boolean
          terminated_at: string | null
          terminated_by_id: string | null
          created_at: string | null
          leader: boolean
        }
        Insert: {
          id: string
          names?: string
          email?: string | null
          phone?: string | null
          gender?: string
          idcard?: number | null
          group_id: number
          active?: boolean
          activated_at?: string | null
          activated_by_id?: string | null
          terminated?: boolean
          terminated_at?: string | null
          terminated_by_id?: string | null
          created_at?: string | null
          leader?: boolean
        }
        Update: {
          id?: string
          names?: string
          email?: string | null
          phone?: string | null
          gender?: string
          idcard?: number | null
          group_id?: number
          active?: boolean
          activated_at?: string | null
          activated_by_id?: string | null
          terminated?: boolean
          terminated_at?: string | null
          terminated_by_id?: string | null
          created_at?: string | null
          leader?: boolean
        }
      }
      supervisor: {
        Row: {
          id: string
          names: string
          email: string | null
          phone: string
          gender: string
          idcard: number
          active: boolean
          activated_at: string | null
          activated_by_id: string | null
          terminated: boolean
          terminated_at: string | null
          terminated_by_id: string | null
          created_at: string | null
          admin: boolean
        }
        Insert: {
          id?: string
          names: string
          email?: string | null
          phone: string
          gender: string
          idcard: number
          active?: boolean
          activated_at?: string | null
          activated_by_id?: string | null
          terminated?: boolean
          terminated_at?: string | null
          terminated_by_id?: string | null
          created_at?: string | null
          admin?: boolean
        }
        Update: {
          id?: string
          names?: string
          email?: string | null
          phone?: string
          gender?: string
          idcard?: number
          active?: boolean
          activated_at?: string | null
          activated_by_id?: string | null
          terminated?: boolean
          terminated_at?: string | null
          terminated_by_id?: string | null
          created_at?: string | null
          admin?: boolean
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      contributions_by_month: {
        Args: { iid: string; date: string }
        Returns: {
          contributions_number: number
          total_amount: number
          created_month: string
        }[]
      }
      loans_by_month: {
        Args: { iid: string; date: string }
        Returns: {
          loans_number: number
          total_amount: number
          created_month: string
        }[]
      }
    }
    Enums: {
      [_ in never]: never
    }
  }
}

