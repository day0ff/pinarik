import {Module, DynamicModule} from '@nestjs/common';
import {TypeOrmModule, TypeOrmModuleOptions} from '@nestjs/typeorm';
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
                    useFactory: (config: ConfigService) => typeOrmConfig(config) as TypeOrmModuleOptions,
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