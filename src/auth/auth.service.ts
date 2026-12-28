import { ConflictException, Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { RegisterDto } from './dto/register.dto.js';

@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UsersService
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
}
