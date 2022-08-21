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
      request: {
        Row: {
          id: number;
          initator: number;
          group: number | null;
          reason: string | null;
          amount: number | null;
          method: string | null;
          tx: string | null;
          confirmed: boolean;
          confirmed_at: string | null;
          confirmed_by: number | null;
          denied: boolean | null;
          denial_reason: string | null;
          created_at: string | null;
        };
        Insert: {
          id?: number;
          initator: number;
          group?: number | null;
          reason?: string | null;
          amount?: number | null;
          method?: string | null;
          tx?: string | null;
          confirmed?: boolean;
          confirmed_at?: string | null;
          confirmed_by?: number | null;
          denied?: boolean | null;
          denial_reason?: string | null;
          created_at?: string | null;
        };
        Update: {
          id?: number;
          initator?: number;
          group?: number | null;
          reason?: string | null;
          amount?: number | null;
          method?: string | null;
          tx?: string | null;
          confirmed?: boolean;
          confirmed_at?: string | null;
          confirmed_by?: number | null;
          denied?: boolean | null;
          denial_reason?: string | null;
          created_at?: string | null;
        };
      };
      group: {
        Row: {
          id: number;
          name: string;
          country: string;
          sector: string;
          cell: string;
          village: string;
          email: string | null;
          phone: string | null;
          created_at: string;
          updated_at: string;
          district: string;
          province: string;
        };
        Insert: {
          id?: number;
          name: string;
          country: string;
          sector: string;
          cell: string;
          village: string;
          email?: string | null;
          phone?: string | null;
          created_at?: string;
          updated_at?: string;
          district: string;
          province: string;
        };
        Update: {
          id?: number;
          name?: string;
          country?: string;
          sector?: string;
          cell?: string;
          village?: string;
          email?: string | null;
          phone?: string | null;
          created_at?: string;
          updated_at?: string;
          district?: string;
          province?: string;
        };
      };
      member: {
        Row: {
          id: number;
          names: string;
          email: string | null;
          phone: string | null;
          gender: string | null;
          group: number;
          created_at: string | null;
          updated_at: string | null;
          idcard: number | null;
          active: boolean;
          activated_by: number | null;
          activated_at: string | null;
          terminated: boolean;
          terminated_at: string | null;
          terminated_by: number | null;
        };
        Insert: {
          id?: number;
          names?: string;
          email?: string | null;
          phone?: string | null;
          gender?: string | null;
          group: number;
          created_at?: string | null;
          updated_at?: string | null;
          idcard?: number | null;
          active?: boolean;
          activated_by?: number | null;
          activated_at?: string | null;
          terminated: boolean;
          terminated_at?: string | null;
          terminated_by?: number | null;
        };
        Update: {
          id?: number;
          names?: string;
          email?: string | null;
          phone?: string | null;
          gender?: string | null;
          group?: number;
          created_at?: string | null;
          updated_at?: string | null;
          idcard?: number | null;
          active?: boolean;
          activated_by?: number | null;
          activated_at?: string | null;
          terminated?: boolean;
          terminated_at?: string | null;
          terminated_by?: number | null;
        };
      };
    };
    Functions: {};
  };
}

