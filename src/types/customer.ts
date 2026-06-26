export type Customer = {
  id: string;

  company_name: string;

  market: string;

  category: string;

  status: string;

  pipeline_stage?: string;

  assigned_to?: string;

  owner_user_id?: string;

  email?: string;

  phone?: string;

  website?: string;

  notes?: string;

  created_at?: string;
};