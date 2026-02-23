import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { ListPostsQuery } from '@/application/queries/posts/list-posts.query';
import { GetPostQuery } from '@/application/queries/posts/get-post.query';
import { CreatePostCommand } from '@/application/commands/posts/create-post.command';
import { UpdatePostCommand } from '@/application/commands/posts/update-post.command';
import { DeletePostCommand } from '@/application/commands/posts/delete-post.command';
import { CreatePostDto } from '@/application/dtos/create-post.dto';
import { UpdatePostDto } from '@/application/dtos/update-post.dto';
import { JwtAuthGuard } from '@/adapters/security/guards/jwt-auth.guard';
import { RolesGuard } from '@/adapters/security/guards/roles.guard';
import { Roles } from '@/adapters/security/decorators/roles.decorator';
import { Role } from '@/domain/roles';
import { CurrentUser } from '@/adapters/security/decorators/current-user.decorator';
import { RequestUser } from '@/adapters/security/strategies/jwt.strategy';

@Controller('posts')
export class PostsController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Get()
  async list() {
    return this.queryBus.execute(new ListPostsQuery());
  }

  @Get(':id')
  async getOne(@Param('id') id: string) {
    const post = await this.queryBus.execute(new GetPostQuery(id));
    if (!post) throw new Error('Post not found');
    return post;
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(
    @Body() dto: CreatePostDto,
    @CurrentUser() user: RequestUser,
  ) {
    const id = await this.commandBus.execute(
      new CreatePostCommand(dto.title, dto.content ?? null),
    );
    return { id, message: 'Post created' };
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  async update(
    @Param('id') id: string,
    @Body() dto: UpdatePostDto,
  ) {
    await this.commandBus.execute(
      new UpdatePostCommand(id, dto.title, dto.content),
    );
    return { message: 'Post updated' };
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  async delete(@Param('id') id: string) {
    await this.commandBus.execute(new DeletePostCommand(id));
    return { message: 'Post deleted' };
  }
}
