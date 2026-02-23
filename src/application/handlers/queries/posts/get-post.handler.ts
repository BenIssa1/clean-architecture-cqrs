import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { Post } from '@/domain/entities/post.entity';
import { PostRepository } from '@/domain/ports/post.repository';
import { GetPostQuery } from '@/application/queries/posts/get-post.query';

@QueryHandler(GetPostQuery)
export class GetPostHandler implements IQueryHandler<GetPostQuery> {
  constructor(private readonly repo: PostRepository) {}

  async execute(query: GetPostQuery): Promise<Post | null> {
    return this.repo.findById(query.id);
  }
}
