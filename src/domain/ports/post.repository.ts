import { Post } from '@/domain/entities/post.entity';

export abstract class PostRepository {
  abstract findAll(): Promise<Post[]>;
  abstract findById(id: string): Promise<Post | null>;
  abstract save(post: Post): Promise<void>;
  abstract delete(id: string): Promise<void>;
}
