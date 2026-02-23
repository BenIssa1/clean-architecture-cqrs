import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { JwtService } from '@nestjs/jwt';
import { LoginCommand } from '@/application/commands/auth/login.command';
import { PasswordHasher } from '@/domain/ports/password-hasher';
import { UserRepository } from '@/domain/ports/user.repository';
import { Email } from '@/domain/value-objects/email';

@CommandHandler(LoginCommand)
export class LoginHandler implements ICommandHandler<LoginCommand> {
  constructor(
    private readonly repo: UserRepository,
    private readonly hasher: PasswordHasher,
    private readonly jwt: JwtService,
  ) {}

  async execute(command: LoginCommand): Promise<string> {
    const email = new Email(command.email);
    const user = await this.repo.findByEmail(email.value);

    if (!user) throw new Error('Invalid credentials');

    const valid = await this.hasher.compare(command.password, user.password);

    if (!valid) throw new Error('Invalid credentials');

    return this.jwt.sign({ sub: user.id, role: user.role });
  }
}
