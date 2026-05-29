import { IUserRepository } from '../../domain/repositories/user.repository.interface';
import { UserId } from '../../domain/value-objects/user-id.value-object';
import { NotFoundError } from '../../domain/exceptions/not-found.error';
import { UserResponseDto } from '../dtos/user-response.dto';
import { UserMapper } from '../mappers/user.mapper';

export interface GetUserDto {
  readonly id: string;
}

export const GET_USER_USE_CASE_TOKEN = Symbol('GetUserUseCase');

/**
 * GetUserUseCase — fetches a single user by id.
 */
export class GetUserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(dto: GetUserDto): Promise<UserResponseDto> {
    const userId = UserId.from(dto.id);
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new NotFoundError('User', dto.id);
    }

    return UserMapper.toResponseDto(user);
  }
}
