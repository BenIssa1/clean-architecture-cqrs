import { Injectable } from '@nestjs/common';
import { Post } from '@/domain/entities/post.entity';
import { PostRepository } from '@/domain/ports/post.repository';
import { PrismaService } from '@/infrastructure/prisma.service';

@Injectable()
export class PrismaPostRepository implements PostRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Post[]> {
    const records = await this.prisma.post.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return records.map(
      (r) => new Post(r.id, r.title, r.content, r.createdAt),
    );
  }

  async findById(id: string): Promise<Post | null> {
    const record = await this.prisma.post.findUnique({ where: { id } });
    if (!record) return null;
    return new Post(record.id, record.title, record.content, record.createdAt);
  }

  async save(post: Post): Promise<void> {
    await this.prisma.post.upsert({
      where: { id: post.id },
      create: {
        id: post.id,
        title: post.title,
        content: post.content,
        createdAt: post.createdAt,
      },
      update: {
        title: post.title,
        content: post.content,
      },
    });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.post.delete({ where: { id } });
  }
}
