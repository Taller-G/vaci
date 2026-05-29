import { Module } from '@nestjs/common';
import { UsersController } from './controllers/users.controller';
import { PersistenceModule } from '../../infrastructure/persistence/persistence.module';
import { USER_REPOSITORY_TOKEN } from '../../domain/repositories/user.repository.interface';
import { UserUniquenessService } from '../../domain/services/user-uniqueness.service';

import { CreateUserUseCase, CREATE_USER_USE_CASE_TOKEN } from '../../application/use-cases/create-user.use-case';
import { GetUserUseCase, GET_USER_USE_CASE_TOKEN } from '../../application/use-cases/get-user.use-case';
import { ListUsersUseCase, LIST_USERS_USE_CASE_TOKEN } from '../../application/use-cases/list-users.use-case';
import { UpdateUserUseCase, UPDATE_USER_USE_CASE_TOKEN } from '../../application/use-cases/update-user.use-case';
import { DeleteUserUseCase, DELETE_USER_USE_CASE_TOKEN } from '../../application/use-cases/delete-user.use-case';

/**
 * UsersModule — wires use cases, domain services, and the repository together
 * using NestJS DI, then exposes the HTTP controller.
 */
@Module({
  imports: [PersistenceModule],
  controllers: [UsersController],
  providers: [
    // Domain service — needs the repository injected
    {
      provide: UserUniquenessService,
      useFactory: (repo: InstanceType<typeof Object>) =>
        new UserUniquenessService(repo),
      inject: [USER_REPOSITORY_TOKEN],
    },

    // Use cases
    {
      provide: CREATE_USER_USE_CASE_TOKEN,
      useFactory: (repo: InstanceType<typeof Object>, svc: UserUniquenessService) =>
        new CreateUserUseCase(repo, svc),
      inject: [USER_REPOSITORY_TOKEN, UserUniquenessService],
    },
    {
      provide: GET_USER_USE_CASE_TOKEN,
      useFactory: (repo: InstanceType<typeof Object>) => new GetUserUseCase(repo),
      inject: [USER_REPOSITORY_TOKEN],
    },
    {
      provide: LIST_USERS_USE_CASE_TOKEN,
      useFactory: (repo: InstanceType<typeof Object>) => new ListUsersUseCase(repo),
      inject: [USER_REPOSITORY_TOKEN],
    },
    {
      provide: UPDATE_USER_USE_CASE_TOKEN,
      useFactory: (repo: InstanceType<typeof Object>, svc: UserUniquenessService) =>
        new UpdateUserUseCase(repo, svc),
      inject: [USER_REPOSITORY_TOKEN, UserUniquenessService],
    },
    {
      provide: DELETE_USER_USE_CASE_TOKEN,
      useFactory: (repo: InstanceType<typeof Object>) => new DeleteUserUseCase(repo),
      inject: [USER_REPOSITORY_TOKEN],
    },
  ],
})
export class UsersModule {}
