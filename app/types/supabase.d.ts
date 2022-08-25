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
          terminated_by: number | null;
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
          terminated_by?: number | null;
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
          terminated_by?: number | null;
        };
      };
      member: {
        Row: {
          id: number;
          email: string | null;
          phone: string | null;
          idcard: number | null;
          group: number | null;
          activated_at: string | null;
          activated_by: number | null;
          terminated_at: string | null;
          terminated_by: number | null;
          names: string;
          gender: string;
          active: boolean;
          terminated: boolean;
          created_at: string | null;
        };
        Insert: {
          id?: number;
          email?: string | null;
          phone?: string | null;
          idcard?: number | null;
          group?: number | null;
          activated_at?: string | null;
          activated_by?: number | null;
          terminated_at?: string | null;
          terminated_by?: number | null;
          names?: string;
          gender?: string;
          active?: boolean;
          terminated?: boolean;
          created_at?: string | null;
        };
        Update: {
          id?: number;
          email?: string | null;
          phone?: string | null;
          idcard?: number | null;
          group?: number | null;
          activated_at?: string | null;
          activated_by?: number | null;
          terminated_at?: string | null;
          terminated_by?: number | null;
          names?: string;
          gender?: string;
          active?: boolean;
          terminated?: boolean;
          created_at?: string | null;
        };
      };
      request: {
        Row: {
          id: number;
          initiator: number;
          group: number;
          reason: string | null;
          amount: number;
          method: string;
          currency: string;
          tx: string | null;
          confirmed: boolean | null;
          message: string | null;
          confirmed_by: number | null;
          confirmed_at: string | null;
          reviewed: boolean;
          created_at: string;
        };
        Insert: {
          id?: number;
          initiator: number;
          group: number;
          reason?: string | null;
          amount: number;
          method: string;
          currency: string;
          tx?: string | null;
          confirmed?: boolean | null;
          message?: string | null;
          confirmed_by?: number | null;
          confirmed_at?: string | null;
          reviewed?: boolean;
          created_at?: string;
        };
        Update: {
          id?: number;
          initiator?: number;
          group?: number;
          reason?: string | null;
          amount?: number;
          method?: string;
          currency?: string;
          tx?: string | null;
          confirmed?: boolean | null;
          message?: string | null;
          confirmed_by?: number | null;
          confirmed_at?: string | null;
          reviewed?: boolean;
          created_at?: string;
        };
      };
    };
    Functions: {};
  };
}

