import { Module } from '@nestjs/common';
import { PrismaModule } from '~/config/prisma/prisma.module';
import { PostModule } from '~/post/post.module';
import { UserModule } from '~/user/user.module';
import { AppController } from '~/app/app.controller';
import { AppService } from './app.service';

@Module({
  imports: [PrismaModule, PostModule, UserModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
