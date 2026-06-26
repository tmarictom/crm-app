export type Customer = {
  id: string;
  company_name: string;
};

export type Reminder = {
  id: string;

  customer_id: string;

  assigned_user_id: string | null;

  title: string;

  description: string;

  reminder_type: string;

  status: string;

  due_date: string;

  completed: boolean;

  created_at: string;

  customers:
    | Customer
    | null;
};