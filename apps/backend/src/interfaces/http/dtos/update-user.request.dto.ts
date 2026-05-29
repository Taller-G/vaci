import { IsEmail, IsString, MinLength, MaxLength, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

/**
 * HTTP-level request body for PATCH /users/:id.
 */
export class UpdateUserRequestDto {
  @ApiPropertyOptional({ example: 'bob@example.com', description: 'New email address' })
  @IsOptional()
  @IsEmail({}, { message: 'email must be a valid email address' })
  email?: string;

  @ApiPropertyOptional({ example: 'Bob Jones', description: 'Updated full name' })
  @IsOptional()
  @IsString()
  @MinLength(2, { message: 'name must be at least 2 characters' })
  @MaxLength(100, { message: 'name must not exceed 100 characters' })
  name?: string;
}
