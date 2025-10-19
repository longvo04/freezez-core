import { Module } from '@nestjs/common';
import { PrismaModule } from '~/config/prisma/prisma.module';
import { UsersService } from './user.service';
import { UserController } from './user.controller';

@Module({
  imports: [PrismaModule],
  controllers: [UserController],
  providers: [UsersService]
})
export class UserModule {}
