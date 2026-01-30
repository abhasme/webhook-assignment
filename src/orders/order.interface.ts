export interface Order {
    order_id: string;
    status: 'created' | 'updated' | 'cancelled';
    total_amount: number;
    last_event_id: string | null;
    updated_at: number | null;
  }
  