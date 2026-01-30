import { Injectable } from '@nestjs/common';
import { orders } from './order.store';

@Injectable()
export class OrderService {
  processEvent(eventType: string, payload: any) {
    const { orderId, amount, eventId, timestamp } = payload;

    let order = orders.get(orderId) || {
      order_id: orderId,
      status: 'created',
      total_amount: 0,
      last_event_id: null,
      updated_at: null,
    };

    if (eventType === 'order.created') {
      order.status = 'created';
      order.total_amount = amount;
    }

    if (eventType === 'order.updated') {
      order.status = 'updated';
      order.total_amount = amount;
    }

    if (eventType === 'order.cancelled') {
      order.status = 'cancelled';
    }

    order.last_event_id = eventId;
    order.updated_at = timestamp;

    orders.set(orderId, order);
  }
}
