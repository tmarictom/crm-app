export type Reminder = {
  id: string;

  customer_id: string;

  title: string;

  description?: string;

  due_date: string;

  completed: boolean;
};