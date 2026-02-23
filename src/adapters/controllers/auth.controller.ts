import { Body, Controller, Post } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { RegisterCommand } from '@/application/commands/auth/register.command';
import { LoginCommand } from '@/application/commands/auth/login.command';
import { RegisterDto } from '@/application/dtos/register.dto';
import { LoginDto } from '@/application/dtos/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly commandBus: CommandBus) {}

  @Post('register')
  async register(@Body() dto: RegisterDto) {
    await this.commandBus.execute(
      new RegisterCommand(dto.email, dto.password),
    );

    return { message: 'User created' };
  }

  @Post('login')
  async login(@Body() dto: LoginDto) {
    const token = await this.commandBus.execute(
      new LoginCommand(dto.email, dto.password),
    );

    return { access_token: token };
  }
}
