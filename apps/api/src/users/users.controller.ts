import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  ParseUUIDPipe,
  NotFoundException,
  UseGuards,
} from '@nestjs/common';
import { ROLES } from '@pinarik/shared/domain/roles';
import { PERMISSIONS } from '@pinarik/shared/domain/permissions';
import { AllowSelf, Roles, Permissions } from '@pinarik/shared/lib/decorators';
import { LoggerService } from '../logger';
import { JwtRbacGuard } from '../guards';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly logger: LoggerService,
  ) {
    this.logger.assign({
      context: UsersController.name,
    });
  }

  // POST /users
  @Post('register')
  create(@Body() data: CreateUserDto) {
    this.logger.info('User registration initiated', data);
    return this.usersService.create(data);
  }

  // GET /users
  @Get()
  @UseGuards(JwtRbacGuard)
  @Roles(ROLES.ADMIN)
  findAll() {
    this.logger.debug('Fetching all users');
    return this.usersService.findAll();
  }

  // GET /users/:id
  @Get(':id')
  @UseGuards(JwtRbacGuard)
  @Roles(ROLES.ADMIN)
  @AllowSelf()
  findOne(
    @Param(
      'id',
      new ParseUUIDPipe({
        exceptionFactory: () => new NotFoundException('User not found'),
      }),
    )
    id: string,
  ) {
    this.logger.debug('Fetching user by ID', { userId: id });
    return this.usersService.findOne(id);
  }

  // PATCH /users/:id
  @Patch(':id')
  update(
    @Param(
      'id',
      new ParseUUIDPipe({
        exceptionFactory: () => new NotFoundException('User not found'),
      }),
    )
    id: string,
    @Body() data: UpdateUserDto,
  ) {
    this.logger.info('Updating user', { userId: id, ...data });
    return this.usersService.update(id, data);
  }

  @Delete(':id')
  remove(
    @Param(
      'id',
      new ParseUUIDPipe({
        exceptionFactory: () => new NotFoundException('User not found'),
      }),
    )
    id: string,
  ) {
    this.logger.warn('User deletion requested', { userId: id });
    return this.usersService.remove(id);
  }
}
