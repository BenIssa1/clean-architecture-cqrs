import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { randomUUID } from 'crypto';
import { CreatePostCommand } from '@/application/commands/posts/create-post.command';
import { Post } from '@/domain/entities/post.entity';
import { PostRepository } from '@/domain/ports/post.repository';

@CommandHandler(CreatePostCommand)
export class CreatePostHandler implements ICommandHandler<CreatePostCommand> {
  constructor(private readonly repo: PostRepository) {}

  async execute(command: CreatePostCommand): Promise<string> {
    const post = new Post(
      randomUUID(),
      command.title,
      command.content ?? null,
      new Date(),
    );
    await this.repo.save(post);
    return post.id;
  }
}
