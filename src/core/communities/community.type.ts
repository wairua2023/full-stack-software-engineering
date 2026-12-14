export interface Community {
  id: string;
  name: string;
  description: string;
  type: string;
  createdAt: Date;
}

export type CreateCommunityInput = Pick<
  Community,
  'name' | 'description' | 'type'
>;
