import {DataSource} from 'typeorm';
import {ConfigService} from '@nestjs/config';
import {config} from 'dotenv';
import {typeOrmConfig} from "./database/database.config";
import {DataSourceOptions} from "typeorm/data-source/DataSourceOptions";
import {Role} from "./entities/roles";
import {User} from "./entities/users";
import {Permission} from "./entities/permissions";
import {RefreshToken} from "./entities/refresh-token";

config();

const defaultDatabaseConfig = typeOrmConfig(new ConfigService());

export const AppDataSource = new DataSource({
    ...defaultDatabaseConfig,
    entities: [Permission, RefreshToken, Role, User],
    migrations: [__dirname + '/migrations/*.ts'],
} as DataSourceOptions);