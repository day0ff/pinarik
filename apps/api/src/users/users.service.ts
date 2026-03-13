import {
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { plainToInstance } from 'class-transformer';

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
  ) {}

  // Helper: map entity -> DTO
  private toResponse(user: User): ResponseUserDto {
    return plainToInstance(ResponseUserDto, user, {
      excludeExtraneousValues: true,
    });
  }

  private toResponseList(users: User[]): ResponseUserDto[] {
    return users.map((user) => this.toResponse(user));
  }

  // Login
  // async login(dto: LoginDto): Promise<ResponseUserDto> {
  //   const user = await this.usersRepository.findOne({
  //     where: { username: dto.username },
  //     relations: ['auth'],
  //   });
  //
  //   if (!user) throw new NotFoundException('User not found');
  //
  //   const valid = await bcrypt.compare(dto.password, user.auth.password_hash);
  //
  //   if (!valid) throw new UnauthorizedException('Invalid password');
  //
  //   user.lastLogin = new Date();
  //
  //   const updatedUser = await this.usersRepository.save(user);
  //
  //   return this.toResponse(updatedUser);
  // }

  // CREATE
  async create(dto: CreateUserDto): Promise<ResponseUserDto> {
    const exists = await this.usersRepository.findOne({
      where: [{ email: dto.email }],
    });
    if (exists) throw new ConflictException('Username or email already exists');

    const passwordHash = await bcrypt.hash(dto.password, 12);

    const user = this.usersRepository.create({
      email: dto.email,
      password: passwordHash,
    });

    const savedUser = await this.usersRepository.save(user);

    return this.toResponse(savedUser);
  }

  // FIND ALL
  async findAll(): Promise<ResponseUserDto[]> {
    const users = await this.usersRepository.find();

    return this.toResponseList(users);
  }

  // FIND ONE
  async findOne(id: string): Promise<ResponseUserDto> {
    const user = await this.usersRepository.findOneBy({ id });

    if (!user) {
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

  UPDATE;
  async update(id: string, dto: UpdateUserDto): Promise<ResponseUserDto> {
    const user = await this.findOne(id);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    Object.assign(user, dto);

    const updated = await this.usersRepository.save(user);

    return this.toResponse(updated);
  }

  async anonymize(id: string): Promise<void> {
    await this.usersRepository.update(id, {
      email: null,
      password: null,
      lastLoginAt: null,
      deletedAt: new Date(),
    });
  }

  // DELETE
  async remove(id: string): Promise<ResponseUserDto> {
    const user = await this.usersRepository.findOneBy({ id });

    if (!user) throw new NotFoundException('User not found');

    await this.usersRepository.remove(user);

    return this.toResponse(user);
  }
}
