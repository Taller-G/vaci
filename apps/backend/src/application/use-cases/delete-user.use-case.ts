import { IUserRepository } from '../../domain/repositories/user.repository.interface';
import { UserId } from '../../domain/value-objects/user-id.value-object';
import { NotFoundError } from '../../domain/exceptions/not-found.error';

export interface DeleteUserDto {
  readonly id: string;
}

export const DELETE_USER_USE_CASE_TOKEN = Symbol('DeleteUserUseCase');

/**
 * DeleteUserUseCase — permanently removes a user.
 */
export class DeleteUserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(dto: DeleteUserDto): Promise<void> {
    const userId = UserId.from(dto.id);
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new NotFoundError('User', dto.id);
    }

    await this.userRepository.delete(userId);
  }
}
