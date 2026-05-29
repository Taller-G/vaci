/**
 * Input DTO for the UpdateUserUseCase.
 * All fields are optional — only supplied fields are updated.
 */
export interface UpdateUserDto {
  readonly id: string;
  readonly email?: string;
  readonly name?: string;
}
