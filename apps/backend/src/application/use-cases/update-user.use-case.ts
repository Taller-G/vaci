import { IUserRepository } from '../../domain/repositories/user.repository.interface';
import { UserId } from '../../domain/value-objects/user-id.value-object';
import { Email } from '../../domain/value-objects/email.value-object';
import { NotFoundError } from '../../domain/exceptions/not-found.error';
import { UserUniquenessService } from '../../domain/services/user-uniqueness.service';
import { UpdateUserDto } from '../dtos/update-user.dto';
import { UserResponseDto } from '../dtos/user-response.dto';
import { UserMapper } from '../mappers/user.mapper';

export const UPDATE_USER_USE_CASE_TOKEN = Symbol('UpdateUserUseCase');

/**
 * UpdateUserUseCase — mutates name and/or email of an existing user.
 */
export class UpdateUserUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly userUniquenessService: UserUniquenessService,
  ) {}

  async execute(dto: UpdateUserDto): Promise<UserResponseDto> {
    const userId = UserId.from(dto.id);
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new NotFoundError('User', dto.id);
    }

    if (dto.email !== undefined) {
      const newEmail = Email.create(dto.email);
      if (!user.email.equals(newEmail)) {
        await this.userUniquenessService.assertEmailIsUnique(newEmail);
        user.updateEmail(newEmail);
      }
    }

    if (dto.name !== undefined) {
      user.updateName(dto.name);
    }

    await this.userRepository.update(user);

    return UserMapper.toResponseDto(user);
  }
}
