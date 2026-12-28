import { Body, Controller, Post } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto.js';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';

@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService : AuthService
    ){}
    @Post('register')
    register(@Body() userData: RegisterDto){
        return this.authService.register(userData)
    }

    @Post('login')
    login(@Body() data:LoginDto){
        return this.authService.login(data)
    }
}
