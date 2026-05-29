import { DomainValidationError } from '../exceptions/domain-validation.error';

/**
 * UserId Value Object — wraps a UUID string.
 * Prevents raw strings from leaking across layer boundaries.
 */
export class UserId {
  private readonly _value: string;

  private static readonly UUID_REGEX =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

  private constructor(value: string) {
    this._value = value;
  }

  /**
   * Creates a UserId from an existing UUID string (e.g. from persistence).
   */
  static from(value: string): UserId {
    if (!value || !UserId.UUID_REGEX.test(value)) {
      throw new DomainValidationError(`"${value}" is not a valid UserId (UUID required).`);
    }
    return new UserId(value);
  }

  /**
   * Generates a brand-new UserId.
   * NOTE: The actual UUID generation is delegated here via a tiny inline helper
   * so that the domain remains free of third-party imports.
   */
  static generate(): UserId {
    // RFC 4122 v4 UUID — no external dependency needed in modern Node (>=14.17)
    const uuid = UserId.uuidv4();
    return new UserId(uuid);
  }

  private static uuidv4(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  equals(other: UserId): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }

  get value(): string {
    return this._value;
  }
}
