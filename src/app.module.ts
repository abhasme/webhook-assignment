import { Module } from '@nestjs/common';
import { WebhookModule } from './webhooks/webhooks.module';

@Module({
  imports: [WebhookModule],
})
export class AppModule {}
