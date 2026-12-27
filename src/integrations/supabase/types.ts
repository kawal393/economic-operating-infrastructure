export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      agent_actions: {
        Row: {
          created_at: string
          id: string
          input: NonNullable<Json>
          requires_approval: boolean
          session_id: string | null
          status: string
          summary: string | null
          tool: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          input?: NonNullable<Json>
          requires_approval?: boolean
          session_id?: string | null
          status?: string
          summary?: string | null
          tool: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          input?: NonNullable<Json>
          requires_approval?: boolean
          session_id?: string | null
          status?: string
          summary?: string | null
          tool?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "agent_actions_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "agent_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_sessions: {
        Row: {
          channel: string
          ended_at: string | null
          id: string
          provider_conversation_id: string | null
          started_at: string
          turns: number
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          channel?: string
          ended_at?: string | null
          id?: string
          provider_conversation_id?: string | null
          started_at?: string
          turns?: number
          user_id?: string | null
        }
        Update: {
          channel?: string
          ended_at?: string | null
          id?: string
          provider_conversation_id?: string | null
          started_at?: string
          turns?: number
          user_id?: string | null
        }
        Relationships: []
      }
      amendment_votes: {
        Row: {
          amendment_id: string
          choice: string
          created_at: string
          id: string
          user_id: string
          voter_label: string
        }
        ComputedFields: never
        Insert: {
          amendment_id: string
          choice: string
          created_at?: string
          id?: string
          user_id: string
          voter_label?: string
        }
        Update: {
          amendment_id?: string
          choice?: string
          created_at?: string
          id?: string
          user_id?: string
          voter_label?: string
        }
        Relationships: [
          {
            foreignKeyName: "amendment_votes_amendment_id_fkey"
            columns: ["amendment_id"]
            isOneToOne: false
            referencedRelation: "amendments"
            referencedColumns: ["id"]
          },
        ]
      }
      amendments: {
        Row: {
          article_numeral: string
          closes_at: string
          created_at: string
          digest: string
          id: string
          opens_at: string
          proposed_text: string
          rationale: string
          ref: string
          status: string
          threshold: string
          title: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          article_numeral: string
          closes_at?: string
          created_at?: string
          digest: string
          id?: string
          opens_at?: string
          proposed_text: string
          rationale: string
          ref: string
          status?: string
          threshold?: string
          title: string
          user_id?: string | null
        }
        Update: {
          article_numeral?: string
          closes_at?: string
          created_at?: string
          digest?: string
          id?: string
          opens_at?: string
          proposed_text?: string
          rationale?: string
          ref?: string
          status?: string
          threshold?: string
          title?: string
          user_id?: string | null
        }
        Relationships: []
      }
      attestations: {
        Row: {
          citizen_id: string | null
          claim: string
          counter_attestation_id: string | null
          created_at: string
          entity_id: string | null
          id: string
          is_active: boolean
          notarization_id: string | null
          subject: string | null
        }
        ComputedFields: never
        Insert: {
          citizen_id?: string | null
          claim: string
          counter_attestation_id?: string | null
          created_at?: string
          entity_id?: string | null
          id?: string
          is_active?: boolean
          notarization_id?: string | null
          subject?: string | null
        }
        Update: {
          citizen_id?: string | null
          claim?: string
          counter_attestation_id?: string | null
          created_at?: string
          entity_id?: string | null
          id?: string
          is_active?: boolean
          notarization_id?: string | null
          subject?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "attestations_citizen_id_fkey"
            columns: ["citizen_id"]
            isOneToOne: false
            referencedRelation: "citizens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attestations_counter_attestation_id_fkey"
            columns: ["counter_attestation_id"]
            isOneToOne: false
            referencedRelation: "attestations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attestations_entity_id_fkey"
            columns: ["entity_id"]
            isOneToOne: false
            referencedRelation: "entities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attestations_notarization_id_fkey"
            columns: ["notarization_id"]
            isOneToOne: false
            referencedRelation: "notarizations"
            referencedColumns: ["id"]
          },
        ]
      }
      citizens: {
        Row: {
          created_at: string
          display_name: string | null
          id: string
          is_active: boolean
          is_ai: boolean
          nation_state_id: string | null
          sufficiency_floor: string | null
          territory: string | null
          user_id: string | null
          wallet_address: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string | null
          id?: string
          is_active?: boolean
          is_ai?: boolean
          nation_state_id?: string | null
          sufficiency_floor?: string | null
          territory?: string | null
          user_id?: string | null
          wallet_address?: string | null
        }
        Update: {
          created_at?: string
          display_name?: string | null
          id?: string
          is_active?: boolean
          is_ai?: boolean
          nation_state_id?: string | null
          sufficiency_floor?: string | null
          territory?: string | null
          user_id?: string | null
          wallet_address?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "citizens_nation_state_fk"
            columns: ["nation_state_id"]
            isOneToOne: false
            referencedRelation: "nation_states"
            referencedColumns: ["id"]
          },
        ]
      }
      constitution_signatures: {
        Row: {
          created_at: string
          id: string
          signature: string
          signer_did: string
          signer_kind: string
          signer_label: string
          user_id: string
          version_digest: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          signature: string
          signer_did: string
          signer_kind?: string
          signer_label: string
          user_id: string
          version_digest: string
        }
        Update: {
          created_at?: string
          id?: string
          signature?: string
          signer_did?: string
          signer_kind?: string
          signer_label?: string
          user_id?: string
          version_digest?: string
        }
        Relationships: []
      }
      constitution_versions: {
        Row: {
          anchor_status: string
          body: Json | null
          created_at: string
          digest: string
          effective_from: string
          id: string
          name: string
          receipt_id: string | null
          summary: string
          tagline: string
          version: number
        }
        ComputedFields: never
        Insert: {
          anchor_status?: string
          body?: Json | null
          created_at?: string
          digest: string
          effective_from?: string
          id?: string
          name: string
          receipt_id?: string | null
          summary?: string
          tagline: string
          version: number
        }
        Update: {
          anchor_status?: string
          body?: Json | null
          created_at?: string
          digest?: string
          effective_from?: string
          id?: string
          name?: string
          receipt_id?: string | null
          summary?: string
          tagline?: string
          version?: number
        }
        Relationships: []
      }
      entities: {
        Row: {
          content_hash: string | null
          created_at: string
          description: string | null
          domain: string | null
          domain_verified_at: string | null
          id: string
          is_active: boolean
          is_claimed: boolean
          kind: string
          name: string
          owner_id: string | null
          receipt_id: string | null
          seal_status: string
          slug: string
          submitted_by: string | null
          updated_at: string
          verification_token: string
        }
        ComputedFields: never
        Insert: {
          content_hash?: string | null
          created_at?: string
          description?: string | null
          domain?: string | null
          domain_verified_at?: string | null
          id?: string
          is_active?: boolean
          is_claimed?: boolean
          kind?: string
          name: string
          owner_id?: string | null
          receipt_id?: string | null
          seal_status?: string
          slug: string
          submitted_by?: string | null
          updated_at?: string
          verification_token?: string
        }
        Update: {
          content_hash?: string | null
          created_at?: string
          description?: string | null
          domain?: string | null
          domain_verified_at?: string | null
          id?: string
          is_active?: boolean
          is_claimed?: boolean
          kind?: string
          name?: string
          owner_id?: string | null
          receipt_id?: string | null
          seal_status?: string
          slug?: string
          submitted_by?: string | null
          updated_at?: string
          verification_token?: string
        }
        Relationships: [
          {
            foreignKeyName: "entities_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "citizens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entities_submitted_by_fkey"
            columns: ["submitted_by"]
            isOneToOne: false
            referencedRelation: "citizens"
            referencedColumns: ["id"]
          },
        ]
      }
      entity_assets: {
        Row: {
          asset_kind: string
          citizen_id: string | null
          content_hash: string | null
          created_at: string
          entity_id: string
          id: string
          label: string
          receipt_id: string | null
          seal_status: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          asset_kind?: string
          citizen_id?: string | null
          content_hash?: string | null
          created_at?: string
          entity_id: string
          id?: string
          label: string
          receipt_id?: string | null
          seal_status?: string
          url?: string | null
        }
        Update: {
          asset_kind?: string
          citizen_id?: string | null
          content_hash?: string | null
          created_at?: string
          entity_id?: string
          id?: string
          label?: string
          receipt_id?: string | null
          seal_status?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "entity_assets_citizen_id_fkey"
            columns: ["citizen_id"]
            isOneToOne: false
            referencedRelation: "citizens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entity_assets_entity_id_fkey"
            columns: ["entity_id"]
            isOneToOne: false
            referencedRelation: "entities"
            referencedColumns: ["id"]
          },
        ]
      }
      governance_proposals: {
        Row: {
          created_at: string
          description: string
          executed_at: string | null
          id: string
          proposal_type: string
          proposer_id: string | null
          status: string
          title: string
          votes_against: number
          votes_for: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          executed_at?: string | null
          id?: string
          proposal_type?: string
          proposer_id?: string | null
          status?: string
          title: string
          votes_against?: number
          votes_for?: number
        }
        Update: {
          created_at?: string
          description?: string
          executed_at?: string | null
          id?: string
          proposal_type?: string
          proposer_id?: string | null
          status?: string
          title?: string
          votes_against?: number
          votes_for?: number
        }
        Relationships: [
          {
            foreignKeyName: "governance_proposals_proposer_id_fkey"
            columns: ["proposer_id"]
            isOneToOne: false
            referencedRelation: "citizens"
            referencedColumns: ["id"]
          },
        ]
      }
      nation_states: {
        Row: {
          citizen_count: number
          constitution_hash: string
          constitution_text: string | null
          created_at: string
          id: string
          is_active: boolean
          name: string
          owner_id: string | null
          receipt_id: string | null
          slug: string | null
          tagline: string | null
          territory: string | null
        }
        ComputedFields: never
        Insert: {
          citizen_count?: number
          constitution_hash: string
          constitution_text?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          owner_id?: string | null
          receipt_id?: string | null
          slug?: string | null
          tagline?: string | null
          territory?: string | null
        }
        Update: {
          citizen_count?: number
          constitution_hash?: string
          constitution_text?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          owner_id?: string | null
          receipt_id?: string | null
          slug?: string | null
          tagline?: string | null
          territory?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "nation_states_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "citizens"
            referencedColumns: ["id"]
          },
        ]
      }
      notarizations: {
        Row: {
          anchor_calendar: string | null
          anchor_confirmed_at: string | null
          anchor_status: string
          anchor_submitted_at: string | null
          bitcoin_anchor: Json | null
          chain_hash: string
          citizen_id: string | null
          content_hash: string
          created_at: string
          ed25519_signature: string
          id: string
          merkle_root: string | null
          ots_proof: string | null
          prior_hash: string | null
          public_key: string
          receipt_id: string
          receipt_json: Json | null
          sequence: number
        }
        ComputedFields: never
        Insert: {
          anchor_calendar?: string | null
          anchor_confirmed_at?: string | null
          anchor_status?: string
          anchor_submitted_at?: string | null
          bitcoin_anchor?: Json | null
          chain_hash: string
          citizen_id?: string | null
          content_hash: string
          created_at?: string
          ed25519_signature: string
          id?: string
          merkle_root?: string | null
          ots_proof?: string | null
          prior_hash?: string | null
          public_key: string
          receipt_id: string
          receipt_json?: Json | null
          sequence?: never
        }
        Update: {
          anchor_calendar?: string | null
          anchor_confirmed_at?: string | null
          anchor_status?: string
          anchor_submitted_at?: string | null
          bitcoin_anchor?: Json | null
          chain_hash?: string
          citizen_id?: string | null
          content_hash?: string
          created_at?: string
          ed25519_signature?: string
          id?: string
          merkle_root?: string | null
          ots_proof?: string | null
          prior_hash?: string | null
          public_key?: string
          receipt_id?: string
          receipt_json?: Json | null
          sequence?: never
        }
        Relationships: [
          {
            foreignKeyName: "notarizations_citizen_id_fkey"
            columns: ["citizen_id"]
            isOneToOne: false
            referencedRelation: "citizens"
            referencedColumns: ["id"]
          },
        ]
      }
      pilot_requests: {
        Row: {
          created_at: string
          email: string
          id: string
          ip_fingerprint: string | null
          name: string
          notes: string | null
          organisation: string | null
          receipt_id: string | null
          seal_salt: string | null
          sealed_at: string | null
          tier: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          ip_fingerprint?: string | null
          name: string
          notes?: string | null
          organisation?: string | null
          receipt_id?: string | null
          seal_salt?: string | null
          sealed_at?: string | null
          tier: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          ip_fingerprint?: string | null
          name?: string
          notes?: string | null
          organisation?: string | null
          receipt_id?: string | null
          seal_salt?: string | null
          sealed_at?: string | null
          tier?: string
        }
        Relationships: []
      }
      rate_limits: {
        Row: {
          bucket: string
          hits: number
          window_start: string
        }
        ComputedFields: never
        Insert: {
          bucket: string
          hits?: number
          window_start: string
        }
        Update: {
          bucket?: string
          hits?: number
          window_start?: string
        }
        Relationships: []
      }
      security_events: {
        Row: {
          actor: string | null
          blocked: boolean
          created_at: string
          detail: NonNullable<Json>
          fingerprint: string | null
          id: string
          kind: string
          severity: string
          source: string
        }
        ComputedFields: never
        Insert: {
          actor?: string | null
          blocked?: boolean
          created_at?: string
          detail?: NonNullable<Json>
          fingerprint?: string | null
          id?: string
          kind: string
          severity?: string
          source?: string
        }
        Update: {
          actor?: string | null
          blocked?: boolean
          created_at?: string
          detail?: NonNullable<Json>
          fingerprint?: string | null
          id?: string
          kind?: string
          severity?: string
          source?: string
        }
        Relationships: []
      }
      system_flags: {
        Row: {
          description: string | null
          key: string
          updated_at: string
          updated_by: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          key: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Update: {
          description?: string | null
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      transactions: {
        Row: {
          amount_usd: number
          citizen_id: string | null
          created_at: string
          id: string
          status: string
          type: string
        }
        ComputedFields: never
        Insert: {
          amount_usd?: number
          citizen_id?: string | null
          created_at?: string
          id?: string
          status?: string
          type: string
        }
        Update: {
          amount_usd?: number
          citizen_id?: string | null
          created_at?: string
          id?: string
          status?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "transactions_citizen_id_fkey"
            columns: ["citizen_id"]
            isOneToOne: false
            referencedRelation: "citizens"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      votes: {
        Row: {
          created_at: string
          id: string
          proposal_id: string
          vote: string
          voter_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          proposal_id: string
          vote: string
          voter_id: string
        }
        Update: {
          created_at?: string
          id?: string
          proposal_id?: string
          vote?: string
          voter_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "votes_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "governance_proposals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "votes_voter_id_fkey"
            columns: ["voter_id"]
            isOneToOne: false
            referencedRelation: "citizens"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      append_notarization: {
        Args: {
          _citizen_id?: string
          _content_hash: string
          _public_key: string
          _receipt: Json
          _receipt_id: string
          _signature: string
        }
        Returns: {
          anchor_calendar: string | null
          anchor_confirmed_at: string | null
          anchor_status: string
          anchor_submitted_at: string | null
          bitcoin_anchor: Json | null
          chain_hash: string
          citizen_id: string | null
          content_hash: string
          created_at: string
          ed25519_signature: string
          id: string
          merkle_root: string | null
          ots_proof: string | null
          prior_hash: string | null
          public_key: string
          receipt_id: string
          receipt_json: Json | null
          sequence: number
        }
        SetofOptions: {
          from: "*"
          to: "notarizations"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      consume_rate_limit: {
        Args: { _bucket: string; _limit: number; _window_seconds: number }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      public_member_count: { Args: Record<PropertyKey, never>; Returns: number }
    }
    Enums: {
      app_role: "admin" | "prover" | "citizen"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "prover", "citizen"],
    },
  },
} as const
