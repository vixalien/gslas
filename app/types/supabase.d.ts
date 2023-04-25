export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json }
  | Json[]

export interface Database {
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          operationName?: string
          query?: string
          variables?: Json
          extensions?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      contribution: {
        Row: {
          amount: number
          confirmed: boolean | null
          confirmed_at: string | null
          confirmed_by_id: string | null
          created_at: string
          currency: string
          deleted: boolean
          group_id: number
          id: number
          initiator_id: string
          message: string | null
          method: string
          needs_review: boolean
          reason: string | null
          reviewed: boolean
          tx: string | null
        }
        Insert: {
          amount: number
          confirmed?: boolean | null
          confirmed_at?: string | null
          confirmed_by_id?: string | null
          created_at?: string
          currency: string
          deleted?: boolean
          group_id: number
          id?: number
          initiator_id: string
          message?: string | null
          method: string
          needs_review?: boolean
          reason?: string | null
          reviewed?: boolean
          tx?: string | null
        }
        Update: {
          amount?: number
          confirmed?: boolean | null
          confirmed_at?: string | null
          confirmed_by_id?: string | null
          created_at?: string
          currency?: string
          deleted?: boolean
          group_id?: number
          id?: number
          initiator_id?: string
          message?: string | null
          method?: string
          needs_review?: boolean
          reason?: string | null
          reviewed?: boolean
          tx?: string | null
        }
      }
      deposit: {
        Row: {
          amount: number
          confirmed: boolean | null
          confirmed_at: string | null
          confirmed_by: string | null
          created_at: string
          currency: string
          deleted: boolean
          deleted_at: string | null
          deleted_by: string | null
          id: number
          initiator_id: string
          loan_id: number
          message: string | null
          method: string
          needs_review: boolean
          reason: string | null
        }
        Insert: {
          amount: number
          confirmed?: boolean | null
          confirmed_at?: string | null
          confirmed_by?: string | null
          created_at?: string
          currency?: string
          deleted?: boolean
          deleted_at?: string | null
          deleted_by?: string | null
          id?: number
          initiator_id: string
          loan_id: number
          message?: string | null
          method: string
          needs_review?: boolean
          reason?: string | null
        }
        Update: {
          amount?: number
          confirmed?: boolean | null
          confirmed_at?: string | null
          confirmed_by?: string | null
          created_at?: string
          currency?: string
          deleted?: boolean
          deleted_at?: string | null
          deleted_by?: string | null
          id?: number
          initiator_id?: string
          loan_id?: number
          message?: string | null
          method?: string
          needs_review?: boolean
          reason?: string | null
        }
      }
      group: {
        Row: {
          cell: string
          country: string
          created_at: string
          district: string
          email: string | null
          established: string | null
          id: number
          last_payout: string | null
          name: string
          next_payout: string | null
          phone: string | null
          province: string
          sector: string
          shareouts: number
          terminated: boolean
          terminated_at: string | null
          terminated_by_id: string | null
          updated_at: string
          village: string
        }
        Insert: {
          cell?: string
          country?: string
          created_at?: string
          district?: string
          email?: string | null
          established?: string | null
          id?: number
          last_payout?: string | null
          name?: string
          next_payout?: string | null
          phone?: string | null
          province?: string
          sector?: string
          shareouts?: number
          terminated?: boolean
          terminated_at?: string | null
          terminated_by_id?: string | null
          updated_at?: string
          village?: string
        }
        Update: {
          cell?: string
          country?: string
          created_at?: string
          district?: string
          email?: string | null
          established?: string | null
          id?: number
          last_payout?: string | null
          name?: string
          next_payout?: string | null
          phone?: string | null
          province?: string
          sector?: string
          shareouts?: number
          terminated?: boolean
          terminated_at?: string | null
          terminated_by_id?: string | null
          updated_at?: string
          village?: string
        }
      }
      loan: {
        Row: {
          amount: number
          confirmed: boolean | null
          confirmed_at: string | null
          confirmed_by_id: string | null
          created_at: string | null
          currency: string
          deadline: string
          deleted: boolean
          group_id: number
          id: number
          initiator_id: string
          message: string | null
          monthly: boolean
          monthly_amount: number | null
          name: string
          needs_review: boolean
          paid: boolean
          paid_at: string | null
          paid_by_id: string | null
          reason: string | null
          reviewed: boolean
        }
        Insert: {
          amount: number
          confirmed?: boolean | null
          confirmed_at?: string | null
          confirmed_by_id?: string | null
          created_at?: string | null
          currency: string
          deadline: string
          deleted?: boolean
          group_id: number
          id?: number
          initiator_id: string
          message?: string | null
          monthly?: boolean
          monthly_amount?: number | null
          name: string
          needs_review?: boolean
          paid?: boolean
          paid_at?: string | null
          paid_by_id?: string | null
          reason?: string | null
          reviewed?: boolean
        }
        Update: {
          amount?: number
          confirmed?: boolean | null
          confirmed_at?: string | null
          confirmed_by_id?: string | null
          created_at?: string | null
          currency?: string
          deadline?: string
          deleted?: boolean
          group_id?: number
          id?: number
          initiator_id?: string
          message?: string | null
          monthly?: boolean
          monthly_amount?: number | null
          name?: string
          needs_review?: boolean
          paid?: boolean
          paid_at?: string | null
          paid_by_id?: string | null
          reason?: string | null
          reviewed?: boolean
        }
      }
      member: {
        Row: {
          activated_at: string | null
          activated_by_id: string | null
          active: boolean
          cell: string
          country: string
          created_at: string | null
          district: string
          email: string | null
          gender: string
          group_id: number
          id: string
          joined: string | null
          leader: boolean
          names: string
          phone: string | null
          province: string
          sector: string
          terminated: boolean
          terminated_at: string | null
          terminated_by_id: string | null
          village: string
        }
        Insert: {
          activated_at?: string | null
          activated_by_id?: string | null
          active?: boolean
          cell?: string
          country?: string
          created_at?: string | null
          district?: string
          email?: string | null
          gender?: string
          group_id: number
          id: string
          joined?: string | null
          leader?: boolean
          names?: string
          phone?: string | null
          province?: string
          sector?: string
          terminated?: boolean
          terminated_at?: string | null
          terminated_by_id?: string | null
          village?: string
        }
        Update: {
          activated_at?: string | null
          activated_by_id?: string | null
          active?: boolean
          cell?: string
          country?: string
          created_at?: string | null
          district?: string
          email?: string | null
          gender?: string
          group_id?: number
          id?: string
          joined?: string | null
          leader?: boolean
          names?: string
          phone?: string | null
          province?: string
          sector?: string
          terminated?: boolean
          terminated_at?: string | null
          terminated_by_id?: string | null
          village?: string
        }
      }
      partner: {
        Row: {
          activated_at: string | null
          activated_by_id: string | null
          active: boolean
          created_at: string | null
          email: string | null
          gender: string
          id: string
          names: string
          phone: string
          terminated: boolean
          terminated_at: string | null
          terminated_by_id: string | null
        }
        Insert: {
          activated_at?: string | null
          activated_by_id?: string | null
          active?: boolean
          created_at?: string | null
          email?: string | null
          gender: string
          id?: string
          names: string
          phone: string
          terminated?: boolean
          terminated_at?: string | null
          terminated_by_id?: string | null
        }
        Update: {
          activated_at?: string | null
          activated_by_id?: string | null
          active?: boolean
          created_at?: string | null
          email?: string | null
          gender?: string
          id?: string
          names?: string
          phone?: string
          terminated?: boolean
          terminated_at?: string | null
          terminated_by_id?: string | null
        }
      }
      supervisor: {
        Row: {
          activated_at: string | null
          activated_by_id: string | null
          active: boolean
          admin: boolean
          created_at: string | null
          email: string | null
          gender: string
          id: string
          names: string
          phone: string
          terminated: boolean
          terminated_at: string | null
          terminated_by_id: string | null
        }
        Insert: {
          activated_at?: string | null
          activated_by_id?: string | null
          active?: boolean
          admin?: boolean
          created_at?: string | null
          email?: string | null
          gender: string
          id?: string
          names: string
          phone: string
          terminated?: boolean
          terminated_at?: string | null
          terminated_by_id?: string | null
        }
        Update: {
          activated_at?: string | null
          activated_by_id?: string | null
          active?: boolean
          admin?: boolean
          created_at?: string | null
          email?: string | null
          gender?: string
          id?: string
          names?: string
          phone?: string
          terminated?: boolean
          terminated_at?: string | null
          terminated_by_id?: string | null
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      average_contributions: {
        Args: {
          uid?: string
          gid?: number
        }
        Returns: {
          avg_contributions_per_month: number
          num_months: number
          avg_number: number
        }[]
      }
      contributions_by_month: {
        Args: {
          iid: string
          date?: string
        }
        Returns: {
          contributions_number: number
          total_amount: number
          created_month: string
        }[]
      }
      get_all_contributions: {
        Args: {
          uid?: string
          group_id?: number
        }
        Returns: {
          state: string
          num_contributions_all: number
          total_amount_all: number
        }[]
      }
      get_all_contributions_this_month: {
        Args: {
          uid?: string
          group_id?: number
        }
        Returns: {
          state: string
          num_contributions_all: number
          total_amount_all: number
        }[]
      }
      get_all_loans: {
        Args: {
          uid?: string
          group_id?: number
        }
        Returns: {
          state: string
          num_loans_all: number
          total_amount_all: number
        }[]
      }
      get_all_loans_this_month: {
        Args: {
          uid?: string
          group_id?: number
        }
        Returns: {
          state: string
          num_loans_all: number
          total_amount_all: number
        }[]
      }
      get_contributions: {
        Args: {
          uid?: string
          group_id?: number
          state?: string
        }
        Returns: {
          num_contributions: number
          total_amount: number
        }[]
      }
      get_contributions_this_month: {
        Args: {
          uid?: string
          group_id?: number
          state?: string
        }
        Returns: {
          num_contributions: number
          total_amount: number
        }[]
      }
      get_loans: {
        Args: {
          uid?: string
          group_id?: number
          state?: string
        }
        Returns: {
          num_loans: number
          total_amount: number
        }[]
      }
      loans_by_month: {
        Args: {
          iid: string
          date?: string
        }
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
    CompositeTypes: {
      [_ in never]: never
    }
  }
  storage: {
    Tables: {
      buckets: {
        Row: {
          allowed_mime_types: string[] | null
          avif_autodetection: boolean | null
          created_at: string | null
          file_size_limit: number | null
          id: string
          name: string
          owner: string | null
          public: boolean | null
          updated_at: string | null
        }
        Insert: {
          allowed_mime_types?: string[] | null
          avif_autodetection?: boolean | null
          created_at?: string | null
          file_size_limit?: number | null
          id: string
          name: string
          owner?: string | null
          public?: boolean | null
          updated_at?: string | null
        }
        Update: {
          allowed_mime_types?: string[] | null
          avif_autodetection?: boolean | null
          created_at?: string | null
          file_size_limit?: number | null
          id?: string
          name?: string
          owner?: string | null
          public?: boolean | null
          updated_at?: string | null
        }
      }
      migrations: {
        Row: {
          executed_at: string | null
          hash: string
          id: number
          name: string
        }
        Insert: {
          executed_at?: string | null
          hash: string
          id: number
          name: string
        }
        Update: {
          executed_at?: string | null
          hash?: string
          id?: number
          name?: string
        }
      }
      objects: {
        Row: {
          bucket_id: string | null
          created_at: string | null
          id: string
          last_accessed_at: string | null
          metadata: Json | null
          name: string | null
          owner: string | null
          path_tokens: string[] | null
          updated_at: string | null
          version: string | null
        }
        Insert: {
          bucket_id?: string | null
          created_at?: string | null
          id?: string
          last_accessed_at?: string | null
          metadata?: Json | null
          name?: string | null
          owner?: string | null
          path_tokens?: string[] | null
          updated_at?: string | null
          version?: string | null
        }
        Update: {
          bucket_id?: string | null
          created_at?: string | null
          id?: string
          last_accessed_at?: string | null
          metadata?: Json | null
          name?: string | null
          owner?: string | null
          path_tokens?: string[] | null
          updated_at?: string | null
          version?: string | null
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      can_insert_object: {
        Args: {
          bucketid: string
          name: string
          owner: string
          metadata: Json
        }
        Returns: undefined
      }
      extension: {
        Args: {
          name: string
        }
        Returns: string
      }
      filename: {
        Args: {
          name: string
        }
        Returns: string
      }
      foldername: {
        Args: {
          name: string
        }
        Returns: string[]
      }
      get_size_by_bucket: {
        Args: Record<PropertyKey, never>
        Returns: {
          size: number
          bucket_id: string
        }[]
      }
      search: {
        Args: {
          prefix: string
          bucketname: string
          limits?: number
          levels?: number
          offsets?: number
          search?: string
          sortcolumn?: string
          sortorder?: string
        }
        Returns: {
          name: string
          id: string
          updated_at: string
          created_at: string
          last_accessed_at: string
          metadata: Json
        }[]
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

