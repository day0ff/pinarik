import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { plainToInstance } from 'class-transformer';

import { LoggerService } from '../logger';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginDto } from './dto/login.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ResponseUserDto } from './dto/response-user.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    private readonly logger: LoggerService,
  ) {
    this.logger.assign({
      context: UsersService.name,
    });
  }

  // Helper: map entity -> DTO
  private toResponse(user: User): ResponseUserDto {
    return plainToInstance(ResponseUserDto, user, {
      excludeExtraneousValues: true,
    });
  }

  private toResponseList(users: User[]): ResponseUserDto[] {
    return users.map((user) => this.toResponse(user));
  }

  async create(data: CreateUserDto): Promise<ResponseUserDto> {
    this.logger.debug('Creating new user', data);
    const exists = await this.usersRepository.findOne({
      where: [{ email: data.email }],
    });
    if (exists) {
      this.logger.warn('User registration failed: email already exists', {
        email: data.email,
      });
      throw new ConflictException('Username or email already exists');
    }

    const passwordHash = await bcrypt.hash(data.password, 12);

    const user = this.usersRepository.create({
      email: data.email,
      password: passwordHash,
    });

    const savedUser = await this.usersRepository.save(user);
    this.logger.info('User created successfully', {
      userId: savedUser.id,
      email: savedUser.email,
    });

    return this.toResponse(savedUser);
  }

  async findAll(): Promise<ResponseUserDto[]> {
    this.logger.debug('Fetching all users');
    const users = await this.usersRepository.find();
    this.logger.debug('Users fetched successfully', { count: users.length });

    return this.toResponseList(users);
  }

  async findOne(id: string): Promise<ResponseUserDto> {
    this.logger.debug('Fetching user by ID', { userId: id });
    const user = await this.usersRepository.findOneBy({ id });

    if (!user) {
      this.logger.warn('User not found', { userId: id });
      throw new NotFoundException('User not found');
    }

    return this.toResponse(user);
  }

  async findByEmail(email: string): Promise<User | null> {
    return await this.usersRepository.findOne({ where: { email } });
  }

  async updateLastLogin(id: string): Promise<void> {
    await this.usersRepository.update(id, { lastLoginAt: new Date() });
  }

  async update(id: string, dto: UpdateUserDto): Promise<ResponseUserDto> {
    this.logger.debug('Updating user', { userId: id, ...dto });
    const user = await this.findOne(id);

    if (!user) {
      this.logger.warn('User not found for update', { userId: id });
      throw new NotFoundException('User not found');
    }

    Object.assign(user, dto);

    const updated = await this.usersRepository.save(user);
    this.logger.info('User updated successfully', { userId: updated.id });

    return this.toResponse(updated);
  }

  async anonymize(id: string): Promise<void> {
    this.logger.debug('Anonymizing user account', { userId: id });
    await this.usersRepository.update(id, {
      email: null,
      password: null,
      lastLoginAt: null,
      deletedAt: new Date(),
    });
    this.logger.info('User account anonymized', { userId: id });
  }

  // DELETE
  async remove(id: string): Promise<ResponseUserDto> {
    this.logger.debug('Deleting user', { userId: id });
    const user = await this.usersRepository.findOneBy({ id });

    if (!user) throw new NotFoundException('User not found');

    await this.usersRepository.remove(user);

    return this.toResponse(user);
  }
}
