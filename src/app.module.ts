import * as dotenv from 'dotenv';
dotenv.config();

import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { WaterBodiesModule } from './water-bodies/water-bodies.module';

@Module({
  imports: [PrismaModule, UsersModule, AuthModule, WaterBodiesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
// import { Module } from '@nestjs/common';
// import { PrismaModule } from './prisma/prisma.module';
// import { WaterBodiesController } from './water-bodies/water-bodies.controller';

// @Module({
//   imports: [PrismaModule],
//   controllers: [WaterBodiesController],
//   providers: [],
// })
// export class AppModule {}


// curl -X POST http://localhost:3000/auth/register \
//   -H "Content-Type: application/json" \
//   -d '{"login":"testuser","email":"test@test.com","password":"123456"}'


// curl -X POST http://localhost:3000/auth/login \
//   -H "Content-Type: application/json" \
//   -d '{"login":"testuser","password":"123456"}'

// curl http://localhost:3000/auth/profile \
//   -H "Authorization: Bearer YOUR_ACCESS_TOKEN_HERE"