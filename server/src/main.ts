import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module';
import cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });

  app.enableCors({
    origin: ['http://localhost:3000', 'https://allmart-app.vercel.app/'],
    credentials: true,
  });

  app.use(cookieParser());

  await app.listen(3001);
}
void bootstrap();
