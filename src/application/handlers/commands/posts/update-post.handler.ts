import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UpdatePostCommand } from '@/application/commands/posts/update-post.command';
import { Post } from '@/domain/entities/post.entity';
import { PostRepository } from '@/domain/ports/post.repository';

@CommandHandler(UpdatePostCommand)
export class UpdatePostHandler implements ICommandHandler<UpdatePostCommand> {
  constructor(private readonly repo: PostRepository) {}

  async execute(command: UpdatePostCommand): Promise<void> {
    const post = await this.repo.findById(command.id);
    if (!post) throw new Error('Post not found');

    const updated = new Post(
      post.id,
      command.title ?? post.title,
      command.content !== undefined ? command.content : post.content,
      post.createdAt,
    );
    await this.repo.save(updated);
  }
}
