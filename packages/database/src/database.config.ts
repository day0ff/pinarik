import {ConfigService} from '@nestjs/config';
import {TypeOrmModuleOptions} from '@nestjs/typeorm';
import {SnakeNamingStrategy} from 'typeorm-naming-strategies';

export const typeOrmConfig = (config: ConfigService): TypeOrmModuleOptions => {
    return ({
        type: config.get('DB_TYPE'),
        host: config.get('DB_HOST'),
        port: Number(config.get('DB_PORT')),
        username: config.get('DB_USER'),
        password: config.get<string>('DB_PASSWORD'),
        database: config.get('DB_DATABASE'),
        autoLoadEntities: true,
        synchronize: false,
        namingStrategy: new SnakeNamingStrategy(),
        invalidWhereValuesBehavior: {
            null: 'sql-null',
            undefined: 'ignore',
        },
    }) as TypeOrmModuleOptions;
}