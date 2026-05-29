/**
 * Output DTO returned by all user-related use cases.
 * Use cases NEVER return domain entities — always DTOs.
 */
export interface UserResponseDto {
  readonly id: string;
  readonly email: string;
  readonly name: string;
  readonly createdAt: string; // ISO-8601
  readonly updatedAt: string; // ISO-8601
}
