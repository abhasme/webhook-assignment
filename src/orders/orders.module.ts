import { Module } from '@nestjs/common';
import { OrderService } from './orders.service';

@Module({
  providers: [OrderService]
})
export class OrdersModule {}
