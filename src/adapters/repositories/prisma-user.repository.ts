import { Injectable } from '@nestjs/common';
import { User } from '@/domain/entities/user.entity';
import { Email } from '@/domain/value-objects/email';
import { Role } from '@/domain/roles';
import { UserRepository } from '@/domain/ports/user.repository';
import { PrismaService } from '@/infrastructure/prisma.service';

@Injectable()
export class PrismaUserRepository implements UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByEmail(email: string): Promise<User | null> {
    const record = await this.prisma.user.findUnique({ where: { email } });

    if (!record) return null;

    return new User(
      record.id,
      new Email(record.email),
      record.password,
      record.role as Role,
    );
  }

  async findById(id: string): Promise<User | null> {
    const record = await this.prisma.user.findUnique({ where: { id } });

    if (!record) return null;

    return new User(
      record.id,
      new Email(record.email),
      record.password,
      record.role as Role,
    );
  }

  async save(user: User): Promise<void> {
    await this.prisma.user.create({
      data: {
        id: user.id,
        email: user.email.value,
        password: user.password,
        role: user.role,
      },
    });
  }
}
