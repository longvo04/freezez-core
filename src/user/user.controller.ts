import { Controller, Post, Get, Body } from '@nestjs/common';
import { UsersService } from './user.service';
import { User as UserModel } from 'generated/prisma';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UsersService) {}

  @Get()
  getAllUsers(): string {
    return "hi users"
  }

  @Post()
  async signupUser(
    @Body() userData: { name?: string; email: string },
  ): Promise<UserModel> {
    return this.userService.createUser(userData);
  }
}
