import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Role } from '@/domain/roles';
import { RequestUser } from '@/adapters/security/strategies/jwt.strategy';

export const CurrentUser = createParamDecorator(
  (data: keyof RequestUser | undefined, ctx: ExecutionContext): RequestUser | string | Role => {
    const request = ctx.switchToHttp().getRequest<{ user: RequestUser }>();
    const user = request.user;

    if (data) {
      return user[data];
    }

    return user;
  },
);
