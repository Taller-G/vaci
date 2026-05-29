/**
 * Input DTO for the CreateUserUseCase.
 * Validation decorators are applied here so the interfaces layer can use them,
 * but the DTO itself is a plain data contract with no framework coupling.
 */
export interface CreateUserDto {
  readonly email: string;
  readonly name: string;
}
