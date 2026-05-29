import { DomainValidationError } from '../exceptions/domain-validation.error';

/**
 * Email Value Object — immutable, equality by value.
 * Enforces valid e-mail format at construction time.
 */
export class Email {
  private readonly _value: string;

  private static readonly EMAIL_REGEX =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/;

  private constructor(value: string) {
    this._value = value;
  }

  static create(raw: string): Email {
    if (!raw || raw.trim().length === 0) {
      throw new DomainValidationError('Email address must not be empty.');
    }
    const normalised = raw.trim().toLowerCase();
    if (!Email.EMAIL_REGEX.test(normalised)) {
      throw new DomainValidationError(`"${raw}" is not a valid email address.`);
    }
    return new Email(normalised);
  }

  equals(other: Email): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }

  get value(): string {
    return this._value;
  }
}
