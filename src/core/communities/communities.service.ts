import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import {
  Community,
  CreateCommunityInput,
} from './community.type';

@Injectable()
export class CommunitiesService {
  private readonly communities: Community[] = [];

  findAll(name?: string): Community[] {
    if (!name?.trim()) {
      return [...this.communities];
    }

    const search = name.trim().toLocaleLowerCase();
    return this.communities.filter((community) =>
      community.name.toLocaleLowerCase().includes(search),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find((item) => item.id === id);

    if (!community) {
      throw new NotFoundException(`Community with ID "${id}" was not found`);
    }

    return community;
  }

  create(input: CreateCommunityInput): Community {
    const name = input?.name?.trim();
    const description = input?.description?.trim();
    const type = input?.type?.trim();

    if (!name || !description || !type) {
      throw new BadRequestException(
        'name, description and type are required non-empty strings',
      );
    }

    const community: Community = {
      id: randomUUID(),
      name,
      description,
      type,
      createdAt: new Date(),
    };

    this.communities.push(community);
    return community;
  }
}
