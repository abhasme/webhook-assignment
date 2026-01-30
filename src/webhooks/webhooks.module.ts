import { Module } from '@nestjs/common';
import { WebhookController } from './webhooks.controller';
import { OrderService } from '../orders/orders.service';
import { WebhookService } from './webhooks.service';

@Module({
  controllers: [WebhookController],
  providers: [OrderService, WebhookService],
})
export class WebhookModule {}
