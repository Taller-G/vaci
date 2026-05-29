import { IsEmail, IsString, MinLength, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * HTTP-level request body for POST /users.
 * Validation decorators live here — in the interfaces layer — NOT in the domain.
 */
export class CreateUserRequestDto {
  @ApiProperty({ example: 'alice@example.com', description: 'User email address' })
  @IsEmail({}, { message: 'email must be a valid email address' })
  email!: string;

  @ApiProperty({ example: 'Alice Smith', description: 'Full name of the user' })
  @IsString()
  @MinLength(2, { message: 'name must be at least 2 characters' })
  @MaxLength(100, { message: 'name must not exceed 100 characters' })
  name!: string;
}
