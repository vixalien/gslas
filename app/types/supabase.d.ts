export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json }
  | Json[];

export interface Database {
  public: {
    Tables: {
      member: {
        Row: {
          id: number;
          email: string | null;
          phone: string | null;
          idcard: number | null;
          activated_at: string | null;
          activated_by_id: number | null;
          terminated_at: string | null;
          terminated_by_id: number | null;
          names: string;
          gender: string;
          active: boolean;
          terminated: boolean;
          created_at: string | null;
          group_id: number;
        };
        Insert: {
          id?: number;
          email?: string | null;
          phone?: string | null;
          idcard?: number | null;
          activated_at?: string | null;
          activated_by_id?: number | null;
          terminated_at?: string | null;
          terminated_by_id?: number | null;
          names?: string;
          gender?: string;
          active?: boolean;
          terminated?: boolean;
          created_at?: string | null;
          group_id: number;
        };
        Update: {
          id?: number;
          email?: string | null;
          phone?: string | null;
          idcard?: number | null;
          activated_at?: string | null;
          activated_by_id?: number | null;
          terminated_at?: string | null;
          terminated_by_id?: number | null;
          names?: string;
          gender?: string;
          active?: boolean;
          terminated?: boolean;
          created_at?: string | null;
          group_id?: number;
        };
      };
      request: {
        Row: {
          id: number;
          initiator_id: number;
          group_id: number;
          reason: string | null;
          amount: number;
          method: string;
          currency: string;
          tx: string | null;
          confirmed: boolean | null;
          message: string | null;
          confirmed_by_id: number | null;
          confirmed_at: string | null;
          reviewed: boolean;
          created_at: string;
        };
        Insert: {
          id?: number;
          initiator_id: number;
          group_id: number;
          reason?: string | null;
          amount: number;
          method: string;
          currency: string;
          tx?: string | null;
          confirmed?: boolean | null;
          message?: string | null;
          confirmed_by_id?: number | null;
          confirmed_at?: string | null;
          reviewed?: boolean;
          created_at?: string;
        };
        Update: {
          id?: number;
          initiator_id?: number;
          group_id?: number;
          reason?: string | null;
          amount?: number;
          method?: string;
          currency?: string;
          tx?: string | null;
          confirmed?: boolean | null;
          message?: string | null;
          confirmed_by_id?: number | null;
          confirmed_at?: string | null;
          reviewed?: boolean;
          created_at?: string;
        };
      };
      group: {
        Row: {
          id: number;
          name: string;
          email: string | null;
          phone: string | null;
          province: string;
          country: string;
          district: string;
          sector: string;
          cell: string;
          village: string;
          created_at: string;
          updated_at: string;
          terminated: boolean;
          terminated_at: string | null;
          terminated_by_id: number | null;
        };
        Insert: {
          id?: number;
          name?: string;
          email?: string | null;
          phone?: string | null;
          province?: string;
          country?: string;
          district?: string;
          sector?: string;
          cell?: string;
          village?: string;
          created_at?: string;
          updated_at?: string;
          terminated?: boolean;
          terminated_at?: string | null;
          terminated_by_id?: number | null;
        };
        Update: {
          id?: number;
          name?: string;
          email?: string | null;
          phone?: string | null;
          province?: string;
          country?: string;
          district?: string;
          sector?: string;
          cell?: string;
          village?: string;
          created_at?: string;
          updated_at?: string;
          terminated?: boolean;
          terminated_at?: string | null;
          terminated_by_id?: number | null;
        };
      };
    };
    Functions: {};
  };
}

