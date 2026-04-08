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

import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { AllowSelf } from '../decorators';
import { JwtRbacGuard } from '../auth/auth.jwt.rbac.guard';
import { PERMISSIONS, Permissions } from '@pinarik/shared/lib/permissions';
import { ROLES, Roles } from '@pinarik/shared/lib/roles';
// import { JwtRbacGuard } from '../auth/auth.jwt.rbac.guard';
// import { Roles, ROLES } from '@pinarik/shared/lib/roles';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // POST /users
  @Post('register')
  create(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto);
  }

  // GET /users
  @Get()
  @UseGuards(JwtRbacGuard)
  @Roles(ROLES.ADMIN)
  findAll() {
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
    @Body() dto: UpdateUserDto,
  ) {
    return this.usersService.update(id, dto);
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
    return this.usersService.remove(id);
  }
}
