import { CreateUserUseCase } from './create-user.use-case';
import { InMemoryUserRepository } from '../../infrastructure/repositories/in-memory-user.repository';
import { UserUniquenessService } from '../../domain/services/user-uniqueness.service';
import { DomainValidationError } from '../../domain/exceptions/domain-validation.error';

describe('CreateUserUseCase', () => {
  let repository: InMemoryUserRepository;
  let uniquenessService: UserUniquenessService;
  let useCase: CreateUserUseCase;

  beforeEach(() => {
    repository = new InMemoryUserRepository();
    uniquenessService = new UserUniquenessService(repository);
    useCase = new CreateUserUseCase(repository, uniquenessService);
  });

  it('creates a user and returns a DTO', async () => {
    const result = await useCase.execute({ email: 'alice@example.com', name: 'Alice' });

    expect(result.email).toBe('alice@example.com');
    expect(result.name).toBe('Alice');
    expect(result.id).toBeTruthy();
    expect(result.createdAt).toBeTruthy();
  });

  it('throws when email is already taken', async () => {
    await useCase.execute({ email: 'alice@example.com', name: 'Alice' });

    await expect(
      useCase.execute({ email: 'alice@example.com', name: 'Alice 2' }),
    ).rejects.toThrow(DomainValidationError);
  });

  it('throws on invalid email', async () => {
    await expect(
      useCase.execute({ email: 'bad-email', name: 'Alice' }),
    ).rejects.toThrow(DomainValidationError);
  });
});
