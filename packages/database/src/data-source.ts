import {DataSource} from 'typeorm';
import {ConfigService} from '@nestjs/config';
import {config} from 'dotenv';
import {typeOrmConfig} from "./database/database.config";
import {DataSourceOptions} from "typeorm/data-source/DataSourceOptions";
import {Avatar} from "./entities/avatar";
import {Role} from "./entities/roles";
import {Permission} from "./entities/permissions";
import {Profile} from "./entities/profile";
import {RefreshToken} from "./entities/refresh-token";
import {User} from "./entities/users";

config();

const defaultDatabaseConfig = typeOrmConfig(new ConfigService());

export const AppDataSource = new DataSource({
    ...defaultDatabaseConfig,
    entities: [Avatar, Permission, Profile, RefreshToken, Role, User],
    migrations: [__dirname + '/migrations/*.ts'],
} as DataSourceOptions);