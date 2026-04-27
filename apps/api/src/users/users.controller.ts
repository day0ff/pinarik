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
import { ROLES,  } from '@pinarik/shared/domain/roles';
import { PERMISSIONS  } from '@pinarik/shared/domain/permissions';
import { AllowSelf, Roles, Permissions } from '@pinarik/shared/lib/decorators';
import { JwtRbacGuard } from '../guards';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';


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
