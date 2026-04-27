import { Injectable } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LoggerService } from '@pinarik/shared/lib/logger';
import { RefreshToken } from './entities/refresh-token.entity';

@Injectable()
export class CronJobService {
  constructor(
    private readonly logger: LoggerService,
    @InjectRepository(RefreshToken)
    private readonly refreshRepo: Repository<RefreshToken>,
  ) {
    this.logger.assign({
      context: CronJobService.name,
    });
  }

  @Cron('0 2 * * *')
  async cleanupExpiredAndRevokedTokens() {
    this.logger.info('Starting scheduled token cleanup');
    await this.cleanup();
  }

  async cleanup() {
    this.logger.debug('Cleanup: deleting expired and revoked tokens');
    const result = await this.refreshRepo
      .createQueryBuilder()
      .delete()
      .where('revoked_at IS NOT NULL OR expires_at < NOW()')
      .execute();

    this.logger.info('Refresh token cleanup completed', {
      deletedCount: result.affected,
    });
  }
}
