import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { UsersModule } from '../users/users.module.js';
import { JwtModule } from '@nestjs/jwt';
import 'dotenv/config';
@Module({
  imports:[UsersModule, 
    JwtModule.register({
      secret:process.env.JWT_SECRET,
      signOptions:{
        expiresIn: '1d'
      }
    })
  ],
  controllers: [AuthController],
  providers: [AuthService]
})
export class AuthModule {}
