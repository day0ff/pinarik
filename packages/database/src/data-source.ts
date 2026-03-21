import { DataSource } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { config } from 'dotenv';
import {typeOrmConfig} from "./database/database.config";
import {DataSourceOptions} from "typeorm/data-source/DataSourceOptions";
import {Role} from "./domain/roles";
import {User} from "./domain/users";
import {Permission} from "./domain/permissions";
import {RefreshToken} from "./domain/refresh-token/entities/refresh-token.entity";

config();

const defaultDatabaseConfig = typeOrmConfig(new ConfigService());

export const AppDataSource =  new DataSource({
    ...defaultDatabaseConfig,
    entities: [Permission, RefreshToken, Role, User],
    migrations: [__dirname + '/migrations/*.ts'],
} as DataSourceOptions);