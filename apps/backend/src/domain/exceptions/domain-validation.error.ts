/**
 * Thrown when a domain invariant is violated.
 * Caught by the interfaces layer and mapped to a 400 response.
 */
export class DomainValidationError extends Error {
  readonly code = 'DOMAIN_VALIDATION_ERROR';

  constructor(message: string) {
    super(message);
    this.name = 'DomainValidationError';
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
