import { Email } from '@/domain/value-objects/email';
import { Role } from '@/domain/roles';

export class User {
  constructor(
    public readonly id: string,
    public readonly email: Email,
    public password: string,
    public readonly role: Role,
  ) {}

  changePassword(hashed: string) {
    this.password = hashed;
  }
}
