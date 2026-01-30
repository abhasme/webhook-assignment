import * as crypto from 'crypto';

const secret = 'supersecretkey';
const payload = '{"eventId":"evt_1","orderId":"ord_101","amount":1500,"currency":"INR","timestamp":1712345678}';

const signature = crypto
  .createHmac('sha256', secret)
  .update(payload)
  .digest('hex');

console.log('SIGNATURE:', signature);
console.log('PAYLOAD:', payload);
