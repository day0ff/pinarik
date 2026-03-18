import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RefreshToken } from 'src/tokens/entities/refresh-token.entity';

@Injectable()
export class CronJobService {
  private readonly logger = new Logger(CronJobService.name);

  constructor(
    @InjectRepository(RefreshToken)
    private readonly refreshRepo: Repository<RefreshToken>,
  ) {}

  @Cron('0 2 * * *')
  async cleanupExpiredAndRevokedTokens() {
    await this.cleanup();
  }

  async cleanup() {
    const result = await this.refreshRepo
      .createQueryBuilder()
      .delete()
      .where('revoked_at IS NOT NULL OR expires_at < NOW()')
      .execute();

    this.logger.log(
      `Refresh token cleanup executed, rows deleted: ${result.affected}`,
    );
  }
}
