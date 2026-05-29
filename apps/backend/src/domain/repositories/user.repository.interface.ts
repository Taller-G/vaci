import { User } from '../entities/user.entity';
import { UserId } from '../value-objects/user-id.value-object';
import { Email } from '../value-objects/email.value-object';

/**
 * IUserRepository — describes WHAT persistence operations are needed.
 * The domain owns this interface; infrastructure provides implementations.
 */
export interface IUserRepository {
  /** Persist a new User. */
  save(user: User): Promise<void>;

  /** Update an existing User. */
  update(user: User): Promise<void>;

  /** Find by surrogate key. Returns null when not found. */
  findById(id: UserId): Promise<User | null>;

  /** Find by natural key (email is unique). Returns null when not found. */
  findByEmail(email: Email): Promise<User | null>;

  /** Return all users (paginated in real apps — kept simple here). */
  findAll(): Promise<User[]>;

  /** Hard-delete a user by id. */
  delete(id: UserId): Promise<void>;
}

export const USER_REPOSITORY_TOKEN = Symbol('IUserRepository');
