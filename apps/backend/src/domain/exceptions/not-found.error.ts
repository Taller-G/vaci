/**
 * Thrown when a requested aggregate cannot be found.
 * Caught by the interfaces layer and mapped to a 404 response.
 */
export class NotFoundError extends Error {
  readonly code = 'NOT_FOUND';

  constructor(resource: string, id: string) {
    super(`${resource} with id "${id}" was not found.`);
    this.name = 'NotFoundError';
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
