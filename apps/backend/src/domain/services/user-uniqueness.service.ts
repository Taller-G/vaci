import { Email } from '../value-objects/email.value-object';
import { IUserRepository } from '../repositories/user.repository.interface';
import { DomainValidationError } from '../exceptions/domain-validation.error';

/**
 * UserUniquenessService — Domain Service.
 * Business rule: no two users may share the same email address.
 * Lives in domain because it IS a business rule, but it cannot live on the
 * User entity itself (the entity has no access to other users).
 */
export class UserUniquenessService {
  constructor(private readonly userRepository: IUserRepository) {}

  async assertEmailIsUnique(email: Email): Promise<void> {
    const existing = await this.userRepository.findByEmail(email);
    if (existing !== null) {
      throw new DomainValidationError(
        `A user with email "${email.value}" already exists.`,
      );
    }
  }
}
