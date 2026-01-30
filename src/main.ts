import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as bodyParser from 'body-parser';
import { ValidationPipe } from '@nestjs/common';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(
    bodyParser.raw({
      type: 'application/json',
      verify: (req: any, res, buf) => {
        
        req.rawBody = buf.toString('utf8');
      },
    }),
  );

    // 2️⃣ Enable global validation pipe for DTOs
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true, // Strip unknown properties
        forbidNonWhitelisted: true, // Throw error if unknown property exists
        transform: true, // Automatically transform payload to DTO class
      }),
    );
  await app.listen(process.env.PORT ?? 6000);
}
bootstrap();
