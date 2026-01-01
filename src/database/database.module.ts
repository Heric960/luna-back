import { Global, Module } from '@nestjs/common';
import { AppDataSource, databaseProviders } from './data-source';
import { TypeOrmModule } from '@nestjs/typeorm';

@Global()
@Module({
    imports: [
        TypeOrmModule.forRoot(AppDataSource.options),
    ],
    exports: [TypeOrmModule],
})
export class DatabaseModule {}
