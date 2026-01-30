import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import * as crypto from 'crypto';
import { WebhookDto } from './webhook.dto';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { OrderService } from '../orders/orders.service';
import { log } from '../utils/logger.util';

@Injectable()
export class WebhookService {
  private readonly secret = process.env.WEBHOOK_SECRET || 'supersecret';
  private processedEvents = new Map<string, boolean>();

  constructor(private readonly orderService: OrderService) {}

  // Verify HMAC signature
  verifySignature(rawBody: Buffer, signature: string) {
    const digest = crypto
      .createHmac('sha256', this.secret)
      .update(rawBody)
      .digest('hex');

    if (digest.length !== signature.length ||
        !crypto.timingSafeEqual(Buffer.from(digest), Buffer.from(signature))) {
      throw new UnauthorizedException('Invalid signature');
    }
  }

  // Process webhook payload (raw Buffer -> DTO)
  processWebhook(eventType: string, rawBody: Buffer) {
    let payloadObj: any;

    try {
      payloadObj = JSON.parse(rawBody.toString());
    } catch {
      throw new BadRequestException('Malformed JSON');
    }

    // Convert plain object to DTO instance
    const payload = plainToInstance(WebhookDto, payloadObj);

    // Validate DTO
    const errors = validateSync(payload, { whitelist: true, forbidNonWhitelisted: true });
    if (errors.length > 0) {
      const messages = errors.flatMap(e => Object.values(e.constraints || {}));
      throw new BadRequestException(messages);
    }

    const { eventId, orderId } = payload;

    // Idempotency
    if (this.processedEvents.has(eventId)) {
      log({ eventId, eventType, orderId, status: 'duplicate_ignored' });
      return { message: 'Duplicate event ignored' };
    }

    const supported = ['order.created', 'order.updated', 'order.cancelled'];
    if (!supported.includes(eventType)) {
      log({ eventId, eventType, orderId, status: 'skipped' });
      return { message: 'Unknown event' };
    }

    this.processedEvents.set(eventId, true);
    this.orderService.processEvent(eventType, payload);
    log({ eventId, eventType, orderId, status: 'processed' });

    return { message: 'Processed' };
  }
}
