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
          email: string | null;
          phone: string | null;
          idcard: number | null;
          activated_at: string | null;
          activated_by_id: string | null;
          terminated_at: string | null;
          terminated_by_id: string | null;
          names: string;
          gender: string;
          active: boolean;
          terminated: boolean;
          created_at: string | null;
          id: string;
          group_id: number;
        };
        Insert: {
          email?: string | null;
          phone?: string | null;
          idcard?: number | null;
          activated_at?: string | null;
          activated_by_id?: string | null;
          terminated_at?: string | null;
          terminated_by_id?: string | null;
          names?: string;
          gender?: string;
          active?: boolean;
          terminated?: boolean;
          created_at?: string | null;
          id: string;
          group_id: number;
        };
        Update: {
          email?: string | null;
          phone?: string | null;
          idcard?: number | null;
          activated_at?: string | null;
          activated_by_id?: string | null;
          terminated_at?: string | null;
          terminated_by_id?: string | null;
          names?: string;
          gender?: string;
          active?: boolean;
          terminated?: boolean;
          created_at?: string | null;
          id?: string;
          group_id?: number;
        };
      };
      contribution: {
        Row: {
          id: number;
          initiator_id: string;
          group_id: number;
          reason: string | null;
          amount: number;
          method: string;
          currency: string;
          tx: string | null;
          confirmed: boolean | null;
          message: string | null;
          confirmed_by_id: string | null;
          confirmed_at: string | null;
          reviewed: boolean;
          deleted: boolean;
          created_at: string;
        };
        Insert: {
          id?: number;
          initiator_id: string;
          group_id: number;
          reason?: string | null;
          amount: number;
          method: string;
          currency: string;
          tx?: string | null;
          confirmed?: boolean | null;
          message?: string | null;
          confirmed_by_id?: string | null;
          confirmed_at?: string | null;
          reviewed?: boolean;
          deleted?: boolean;
          created_at?: string;
        };
        Update: {
          id?: number;
          initiator_id?: string;
          group_id?: number;
          reason?: string | null;
          amount?: number;
          method?: string;
          currency?: string;
          tx?: string | null;
          confirmed?: boolean | null;
          message?: string | null;
          confirmed_by_id?: string | null;
          confirmed_at?: string | null;
          reviewed?: boolean;
          deleted?: boolean;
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
          terminated_by_id: string | null;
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
          terminated_by_id?: string | null;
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
          terminated_by_id?: string | null;
        };
      };
      loan: {
        Row: {
          id: number;
          initiator_id: string;
          group_id: number;
          amount: number;
          currency: string;
          message: string | null;
          confirmed: boolean | null;
          confirmed_by_id: string | null;
          confirmed_at: string | null;
          reason: string | null;
          reviewed: boolean;
          deleted: boolean;
          created_at: string | null;
        };
        Insert: {
          id?: number;
          initiator_id: string;
          group_id: number;
          amount: number;
          currency: string;
          message?: string | null;
          confirmed?: boolean | null;
          confirmed_by_id?: string | null;
          confirmed_at?: string | null;
          reason?: string | null;
          reviewed?: boolean;
          deleted?: boolean;
          created_at?: string | null;
        };
        Update: {
          id?: number;
          initiator_id?: string;
          group_id?: number;
          amount?: number;
          currency?: string;
          message?: string | null;
          confirmed?: boolean | null;
          confirmed_by_id?: string | null;
          confirmed_at?: string | null;
          reason?: string | null;
          reviewed?: boolean;
          deleted?: boolean;
          created_at?: string | null;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      contributions_by_month: {
        Args: { iid: string; date: unknown };
        Returns: Record<string, unknown>[];
      };
      loans_by_month: {
        Args: { iid: string; date: unknown };
        Returns: Record<string, unknown>[];
      };
    };
    Enums: {
      [_ in never]: never;
    };
  };
}

