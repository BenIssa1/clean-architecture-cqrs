import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule } from '@nestjs/config';
import { AuthController } from '@/adapters/controllers/auth.controller';
import { PostsController } from '@/adapters/controllers/posts.controller';
import { RegisterHandler } from '@/application/handlers/commands/auth/register.handler';
import { LoginHandler } from '@/application/handlers/commands/auth/login.handler';
import { ListPostsHandler } from '@/application/handlers/queries/posts/list-posts.handler';
import { GetPostHandler } from '@/application/handlers/queries/posts/get-post.handler';
import { CreatePostHandler } from '@/application/handlers/commands/posts/create-post.handler';
import { UpdatePostHandler } from '@/application/handlers/commands/posts/update-post.handler';
import { DeletePostHandler } from '@/application/handlers/commands/posts/delete-post.handler';
import { UserRepository } from '@/domain/ports/user.repository';
import { PostRepository } from '@/domain/ports/post.repository';
import { PasswordHasher } from '@/domain/ports/password-hasher';
import { PrismaUserRepository } from '@/adapters/repositories/prisma-user.repository';
import { PrismaPostRepository } from '@/adapters/repositories/prisma-post.repository';
import { BcryptHasher } from '@/adapters/security/bcrypt-hasher';
import { JwtStrategy } from '@/adapters/security/strategies/jwt.strategy';
import { PrismaService } from '@/infrastructure/prisma.service';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    CqrsModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      secret: process.env.JWT_SECRET ?? 'default-secret-change-me',
      signOptions: { expiresIn: '7d' },
    }),
  ],
  controllers: [AuthController, PostsController],
  providers: [
    RegisterHandler,
    LoginHandler,
    ListPostsHandler,
    GetPostHandler,
    CreatePostHandler,
    UpdatePostHandler,
    DeletePostHandler,
    PrismaService,
    JwtStrategy,
    { provide: UserRepository, useClass: PrismaUserRepository },
    { provide: PostRepository, useClass: PrismaPostRepository },
    { provide: PasswordHasher, useClass: BcryptHasher },
  ],
})
export class AppModule {}
