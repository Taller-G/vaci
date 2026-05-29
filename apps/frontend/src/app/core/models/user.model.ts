/**
 * User model — mirrors the UserResponseDto from the backend.
 * Kept in core/models so it can be shared across features.
 */
export interface User {
  readonly id: string;
  readonly email: string;
  readonly name: string;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface CreateUserPayload {
  email: string;
  name: string;
}

export interface UpdateUserPayload {
  email?: string;
  name?: string;
}
