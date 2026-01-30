import * as crypto from 'crypto';

export function verifySignature(rawBody: string, signature: string, secret: string): boolean {

  const digest = crypto.createHmac('sha256','supersecret').update(rawBody).digest('hex')

  console.log('RAW BODY:', rawBody);
  console.log('GENERATED DIGEST:', digest);
  console.log('HEADER SIGNATURE:', signature);

  return crypto.timingSafeEqual(Buffer.from(digest), Buffer.from(signature));
}
