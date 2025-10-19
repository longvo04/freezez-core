import { Module } from '@nestjs/common';
import { PrismaModule } from '~/config/prisma/prisma.module';
import { PostsService } from './post.service';
import { PostController } from './post.controller';

@Module({
  imports: [PrismaModule],
  controllers: [PostController],
  providers: [PostsService]
})
export class PostModule {}
