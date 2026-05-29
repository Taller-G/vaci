import { IUserRepository } from '../../domain/repositories/user.repository.interface';
import { User } from '../../domain/entities/user.entity';
import { UserId } from '../../domain/value-objects/user-id.value-object';
import { Email } from '../../domain/value-objects/email.value-object';

/**
 * InMemoryUserRepository — development / testing implementation.
 *
 * Stores users in a plain Map. Swap this for a TypeORM / Prisma / Mongoose
 * implementation without touching any other layer.
 *
 * IMPORTANT: This class maps between raw storage records and domain entities.
 * No domain entity ever "escapes" to the caller in a mutated state.
 */
export class InMemoryUserRepository implements IUserRepository {
  private readonly store = new Map<string, User>();

  async save(user: User): Promise<void> {
    this.store.set(user.id.value, user);
  }

  async update(user: User): Promise<void> {
    this.store.set(user.id.value, user);
  }

  async findById(id: UserId): Promise<User | null> {
    return this.store.get(id.value) ?? null;
  }

  async findByEmail(email: Email): Promise<User | null> {
    for (const user of this.store.values()) {
      if (user.email.equals(email)) {
        return user;
      }
    }
    return null;
  }

  async findAll(): Promise<User[]> {
    return Array.from(this.store.values());
  }

  async delete(id: UserId): Promise<void> {
    this.store.delete(id.value);
  }
}
