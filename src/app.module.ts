import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { DatabaseModule } from './database/database.module';
import { SecurityModule } from './security/security.module';
import { BotsModule } from './bots/bots.module';
import { PlataforsModule } from './platafors/platafors.module';
import { BotsModule } from './bots/bots.module';

@Module({
  imports: [UsersModule, DatabaseModule, SecurityModule, BotsModule, PlataforsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
