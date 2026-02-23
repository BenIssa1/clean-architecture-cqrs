import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { Post } from '@/domain/entities/post.entity';
import { PostRepository } from '@/domain/ports/post.repository';
import { ListPostsQuery } from '@/application/queries/posts/list-posts.query';

@QueryHandler(ListPostsQuery)
export class ListPostsHandler implements IQueryHandler<ListPostsQuery> {
  constructor(private readonly repo: PostRepository) {}

  async execute(): Promise<Post[]> {
    return this.repo.findAll();
  }
}
