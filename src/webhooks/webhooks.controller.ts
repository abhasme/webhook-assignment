import { Controller, Post, Req, Res, Headers, HttpStatus } from '@nestjs/common';
import type { Request, Response } from 'express';
import { WebhookService } from './webhooks.service';

@Controller('webhooks')
export class WebhookController {
  constructor(private readonly webhookService: WebhookService) {}

  @Post('provider-x')
  async handleWebhook(
    @Req() req: Request & { rawBody: Buffer },
    @Res() res: Response,
    @Headers('x-signature') signature: string,
    @Headers('x-event-type') eventType: string,
  ) {
    if (!signature) {
      return res.status(HttpStatus.UNAUTHORIZED).send('Missing signature');
    }
  
    try {
      // Verify signature using rawBody
      this.webhookService.verifySignature(req.rawBody, signature);
  
      // Pass rawBody (Buffer) to service; service will parse & validate
      const result = this.webhookService.processWebhook(eventType, req.rawBody);
  
      return res.status(HttpStatus.OK).send(result.message);
    } catch (err: any) {
      return res.status(err.status || 500).send(err.message || 'Error');
    }
  }
  
}
