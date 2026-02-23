import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { randomUUID } from 'crypto';
import { RegisterCommand } from '@/application/commands/auth/register.command';
import { User } from '@/domain/entities/user.entity';
import { Email } from '@/domain/value-objects/email';
import { Role } from '@/domain/roles';
import { PasswordHasher } from '@/domain/ports/password-hasher';
import { UserRepository } from '@/domain/ports/user.repository';

@CommandHandler(RegisterCommand)
export class RegisterHandler implements ICommandHandler<RegisterCommand> {
  constructor(
    private readonly repo: UserRepository,
    private readonly hasher: PasswordHasher,
  ) {}

  async execute(command: RegisterCommand): Promise<void> {
    const existing = await this.repo.findByEmail(command.email);

    if (existing) {
      throw new Error('User already exists');
    }

    const hashed = await this.hasher.hash(command.password);

    const user = new User(
      randomUUID(),
      new Email(command.email),
      hashed,
      Role.USER,
    );

    await this.repo.save(user);
  }
}
