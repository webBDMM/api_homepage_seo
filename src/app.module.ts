import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BranchesModule } from './branches/branches.module';
import { PrismaService } from './prisma/prisma.service';

@Module({
  imports: [BranchesModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}
