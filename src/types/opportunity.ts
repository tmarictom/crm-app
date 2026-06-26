export type Opportunity = {
  id: string;

  title: string;

  value: number;

  status: string;

  market?: string;

  supplier_link?: string;

  notes?: string;

  created_at: string;
};