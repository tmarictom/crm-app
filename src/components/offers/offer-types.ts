export type Customer = {
  id: string;
  company_name: string;
};

export type Offer = {
  id: string;
  offer_number: string | null;
  customer_id: string;

  title: string;
  platform: string;
  offer_link: string;

  value: number;

  status: string;

  created_at: string;

  owner_user_id?: string | null;

  customers:
    | Customer
    | null;
};