import { Module } from '@nestjs/common';
import { USER_REPOSITORY_TOKEN } from '../../domain/repositories/user.repository.interface';
import { InMemoryUserRepository } from '../repositories/in-memory-user.repository';

/**
 * PersistenceModule — binds repository interfaces to concrete implementations.
 *
 * To swap to a real DB, replace InMemoryUserRepository with e.g.
 * TypeOrmUserRepository and add the relevant TypeORM module imports here.
 */
@Module({
  providers: [
    {
      provide: USER_REPOSITORY_TOKEN,
      useClass: InMemoryUserRepository,
    },
  ],
  exports: [USER_REPOSITORY_TOKEN],
})
export class PersistenceModule {}
