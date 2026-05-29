import { IUserRepository, USER_REPOSITORY_TOKEN } from '../../domain/repositories/user.repository.interface';
import { User } from '../../domain/entities/user.entity';
import { Email } from '../../domain/value-objects/email.value-object';
import { UserUniquenessService } from '../../domain/services/user-uniqueness.service';
import { CreateUserDto } from '../dtos/create-user.dto';
import { UserResponseDto } from '../dtos/user-response.dto';
import { UserMapper } from '../mappers/user.mapper';

export const CREATE_USER_USE_CASE_TOKEN = Symbol('CreateUserUseCase');

/**
 * CreateUserUseCase — registers a new user.
 *
 * Orchestration steps:
 *  1. Parse & validate input via domain value objects.
 *  2. Assert email uniqueness via domain service.
 *  3. Create the User aggregate.
 *  4. Persist via repository.
 *  5. Return a DTO (never the entity).
 */
export class CreateUserUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly userUniquenessService: UserUniquenessService,
  ) {}

  async execute(dto: CreateUserDto): Promise<UserResponseDto> {
    const email = Email.create(dto.email);

    await this.userUniquenessService.assertEmailIsUnique(email);

    const user = User.create({ email, name: dto.name });

    await this.userRepository.save(user);

    return UserMapper.toResponseDto(user);
  }
}

export { USER_REPOSITORY_TOKEN };
