import { Get, Req, Post, Body, Controller, UnauthorizedException } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { Public } from "./decorators/public.decorator";
import { CreateUserDto } from "src/users/dto/create-user.dto";

@Controller('auth')
export class SecurityController {
    usersService: any;
    constructor (private readonly authService: AuthService) {}

    @Public()
    @Post('register')
    async register(@Body() createUserDto: CreateUserDto) {
        return this.authService.register(createUserDto);
    }

    @Public()
    @Post('login')
    async login(@Body() body: any) {
        const user = await this.authService.validateUser(body.email, body.password);
        if (!user) throw new UnauthorizedException('Dados inválidos');
        return this.authService.login(user);
    }

    @Get('me')
    async getMe(@Req() req) {
        const userId = req.user.userId;
        return this.usersService.findOneUser(userId);
    }
}