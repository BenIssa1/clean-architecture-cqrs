export class Post {
  constructor(
    public readonly id: string,
    public readonly title: string,
    public readonly content: string | null,
    public readonly createdAt: Date,
  ) {}
}
