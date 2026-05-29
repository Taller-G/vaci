import { Email } from '../value-objects/email.value-object';
import { UserId } from '../value-objects/user-id.value-object';
import { DomainValidationError } from '../exceptions/domain-validation.error';

export interface UserProps {
  id: UserId;
  email: Email;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * User Entity — heart of the domain.
 * Protects its own invariants; knows nothing about persistence or HTTP.
 */
export class User {
  private readonly _id: UserId;
  private _email: Email;
  private _name: string;
  private readonly _createdAt: Date;
  private _updatedAt: Date;

  private constructor(props: UserProps) {
    this._id = props.id;
    this._email = props.email;
    this._name = props.name;
    this._createdAt = props.createdAt;
    this._updatedAt = props.updatedAt;
  }

  // ── Factory ──────────────────────────────────────────────────────────────

  static create(props: { email: Email; name: string }): User {
    User.validateName(props.name);
    const now = new Date();
    return new User({
      id: UserId.generate(),
      email: props.email,
      name: props.name.trim(),
      createdAt: now,
      updatedAt: now,
    });
  }

  static reconstitute(props: UserProps): User {
    return new User(props);
  }

  // ── Invariant guards ─────────────────────────────────────────────────────

  private static validateName(name: string): void {
    if (!name || name.trim().length < 2) {
      throw new DomainValidationError('User name must be at least 2 characters long.');
    }
    if (name.trim().length > 100) {
      throw new DomainValidationError('User name must not exceed 100 characters.');
    }
  }

  // ── Mutators (always re-validate) ────────────────────────────────────────

  updateName(name: string): void {
    User.validateName(name);
    this._name = name.trim();
    this._updatedAt = new Date();
  }

  updateEmail(email: Email): void {
    this._email = email;
    this._updatedAt = new Date();
  }

  // ── Accessors ────────────────────────────────────────────────────────────

  get id(): UserId {
    return this._id;
  }

  get email(): Email {
    return this._email;
  }

  get name(): string {
    return this._name;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }
}
