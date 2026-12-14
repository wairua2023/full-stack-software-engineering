import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { Community, CreateCommunityInput } from './community.type';
import { CommunitiesService } from './communities.service';

@Controller('communities')
export class CommunitiesController {
  constructor(private readonly communitiesService: CommunitiesService) {}

  @Get()
  findAll(@Query('name') name?: string): Community[] {
    return this.communitiesService.findAll(name);
  }

  @Get(':id')
  findOne(@Param('id') id: string): Community {
    return this.communitiesService.findOne(id);
  }

  @Post()
  create(@Body() input: CreateCommunityInput): Community {
    return this.communitiesService.create(input);
  }
}
