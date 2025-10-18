import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface ComplaintCategory {
  id: string;
  name_en: string;
  name_hi: string;
  name_ta: string;
  icon: string;
  sla_hours: number;
}

export interface Complaint {
  id: string;
  complaint_id: string;
  citizen_name: string;
  citizen_phone: string;
  language: string;
  voice_url?: string;
  transcription?: string;
  description: string;
  category_id: string;
  location: string;
  status: 'submitted' | 'in_progress' | 'resolved' | 'escalated';
  priority: 'low' | 'medium' | 'high';
  submitted_at: string;
  due_date: string;
  resolved_at?: string;
  is_synced: boolean;
  created_at: string;
  updated_at: string;
}

export interface ComplaintUpdate {
  id: string;
  complaint_id: string;
  status: string;
  comment?: string;
  updated_by: string;
  sms_sent: boolean;
  created_at: string;
}
