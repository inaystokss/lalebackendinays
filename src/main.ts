import * as dotenv from 'dotenv';
dotenv.config();
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());
  app.enableCors();
  await app.listen(3000);
}
bootstrap();


// curl -X POST http://localhost:3000/auth/register \
//   -H "Content-Type: application/json" \
//   -d '{"login":"testuser","email":"test@test.com","password":"123456"}'


// curl -X POST http://localhost:3000/auth/login \
//   -H "Content-Type: application/json" \
//   -d '{"login":"testuser","password":"123456"}'

// curl http://localhost:3000/auth/profile \
//   -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwibG9naW4iOiJ0ZXN0dXNlciIsInJvbGUiOiJDTElFTlQiLCJpYXQiOjE3NzU5ODkwMDQsImV4cCI6MTc3NTk4OTkwNH0.Ay6VVpBsJlv_gc6Z_SbivMmF-SHny344PwCu3BbYdeY"