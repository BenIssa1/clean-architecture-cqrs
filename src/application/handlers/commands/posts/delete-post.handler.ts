import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { DeletePostCommand } from '@/application/commands/posts/delete-post.command';
import { PostRepository } from '@/domain/ports/post.repository';

@CommandHandler(DeletePostCommand)
export class DeletePostHandler implements ICommandHandler<DeletePostCommand> {
  constructor(private readonly repo: PostRepository) {}

  async execute(command: DeletePostCommand): Promise<void> {
    const post = await this.repo.findById(command.id);
    if (!post) throw new Error('Post not found');
    await this.repo.delete(command.id);
  }
}
