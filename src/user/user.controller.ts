import { Controller, Post, Get, Query } from '@nestjs/common';

import { UserService } from './user.service';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('seed')
  seed() {
    return this.userService.seed(100);
  }

  @Get('search')
  search(@Query('q') q: string) {
    return this.userService.search(q);
  }
}
