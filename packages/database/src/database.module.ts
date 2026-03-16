import {Module, DynamicModule} from '@nestjs/common';
import {TypeOrmModule} from '@nestjs/typeorm';
import {ConfigService} from '@nestjs/config';
import {typeOrmConfig} from './database.config';

@Module({})
export class DatabaseModule {
    static forRootAsync(): DynamicModule {
        return {
            module: DatabaseModule,
            imports: [
                TypeOrmModule.forRootAsync({
                    inject: [ConfigService],
                    useFactory: (config: ConfigService) => typeOrmConfig(config),
                }),
            ],
            exports: [TypeOrmModule],
        };
    }

    static forFeature(entities: Function[]): DynamicModule {
        return {
            module: DatabaseModule,
            imports: [TypeOrmModule.forFeature(entities)],
            exports: [TypeOrmModule],
        };
    }
}