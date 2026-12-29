import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UsersService,
        private readonly jwtService: JwtService
    ) { }

    async register(userData: RegisterDto) {
        const getUser = await this.userService.findByEmail(userData.email)
        if (getUser) {
            throw new ConflictException('email already exests')
        }

        const user = await this.userService.create(userData)
        return {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
        }
    }
    async login(data:LoginDto){
        const user = await this.userService.getUser(data.email)
        if(!user){
            throw new NotFoundException('user not exsets')
        }

        const password = await bcrypt.compare(data.password, user.password )
        if(!password){
            throw new UnauthorizedException('email or password incorrect')
        }
        const payload = {
            id:user._id.toString() , email:user.email , role:user.role
        }

        const token = await this.jwtService.signAsync(payload)

        return {
            message:'login successful', token , user
        }
    }
}
