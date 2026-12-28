import { Injectable } from '@nestjs/common';
import { RegisterDto } from '../auth/dto/register.dto.js';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './schemas/user.schema.js';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
@Injectable()
export class UsersService {
    constructor(
        @InjectModel(User.name)
        private readonly userModel: Model<UserDocument>
    ) { }
    async create(userData: RegisterDto) {
        const hashPassword = await bcrypt.hash(userData.password, 10)
        return this.userModel.create({ ...userData, password: hashPassword })
    }
    async findByEmail(email:string){
        return this.userModel.findOne({email:email})
    }
    async getUser(email:string){
        return this.userModel.findOne({email: email}).select('+password')
    }
}
