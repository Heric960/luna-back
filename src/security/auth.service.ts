import { Injectable } from "@nestjs/common"
import { JwtService } from "@nestjs/jwt";
import { UsersService } from "src/users/users.service";
import { CreateUserDto } from "src/users/dto/create-user.dto";
import * as bcrypt from 'bcrypt';


@Injectable()
export class AuthService {
    constructor(
        private readonly jwtService: JwtService,
        private readonly userService: UsersService,
    ) {}

    async login(user: any) {
        const payload = { 
            username: user.name, 
            sub: user.id, 
            role: user.profile?.internalRole
        };
        return {
            access_token: this.jwtService.sign(payload),
            userName: user.profile?.userName,
        };
    }

    async register(userData: CreateUserDto) {
        return await this.userService.create(userData);
    }

    async validateUser(email: string, pass: string): Promise<any> {
        const user = await this.userService.findByEmail(email);

        if (user && await bcrypt.compare(pass, user.passwordHash)) {
            const { passwordHash, ...result } = user;
            return result;
        }
        return null;
    }
}