import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Inject,
  Param,
  Patch,
  Post,
  UseFilters,
} from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';

import { CreateUserUseCase, CREATE_USER_USE_CASE_TOKEN } from '../../../application/use-cases/create-user.use-case';
import { GetUserUseCase, GET_USER_USE_CASE_TOKEN } from '../../../application/use-cases/get-user.use-case';
import { ListUsersUseCase, LIST_USERS_USE_CASE_TOKEN } from '../../../application/use-cases/list-users.use-case';
import { UpdateUserUseCase, UPDATE_USER_USE_CASE_TOKEN } from '../../../application/use-cases/update-user.use-case';
import { DeleteUserUseCase, DELETE_USER_USE_CASE_TOKEN } from '../../../application/use-cases/delete-user.use-case';
import { UserResponseDto } from '../../../application/dtos/user-response.dto';

import { CreateUserRequestDto } from '../dtos/create-user.request.dto';
import { UpdateUserRequestDto } from '../dtos/update-user.request.dto';
import { DomainExceptionFilter } from '../filters/domain-exception.filter';

/**
 * UsersController — thin HTTP adapter.
 * Validates input → calls use case → returns DTO.
 * Zero business logic lives here.
 */
@ApiTags('users')
@Controller('users')
@UseFilters(DomainExceptionFilter)
export class UsersController {
  constructor(
    @Inject(CREATE_USER_USE_CASE_TOKEN)
    private readonly createUser: CreateUserUseCase,

    @Inject(GET_USER_USE_CASE_TOKEN)
    private readonly getUser: GetUserUseCase,

    @Inject(LIST_USERS_USE_CASE_TOKEN)
    private readonly listUsers: ListUsersUseCase,

    @Inject(UPDATE_USER_USE_CASE_TOKEN)
    private readonly updateUser: UpdateUserUseCase,

    @Inject(DELETE_USER_USE_CASE_TOKEN)
    private readonly deleteUser: DeleteUserUseCase,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Register a new user' })
  @ApiCreatedResponse({ description: 'User created successfully' })
  async create(@Body() body: CreateUserRequestDto): Promise<UserResponseDto> {
    return this.createUser.execute({ email: body.email, name: body.name });
  }

  @Get()
  @ApiOperation({ summary: 'List all users' })
  @ApiOkResponse({ description: 'Array of users' })
  async list(): Promise<UserResponseDto[]> {
    return this.listUsers.execute();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a user by ID' })
  @ApiOkResponse({ description: 'User found' })
  @ApiNotFoundResponse({ description: 'User not found' })
  async findOne(@Param('id') id: string): Promise<UserResponseDto> {
    return this.getUser.execute({ id });
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a user' })
  @ApiOkResponse({ description: 'User updated successfully' })
  @ApiNotFoundResponse({ description: 'User not found' })
  async update(
    @Param('id') id: string,
    @Body() body: UpdateUserRequestDto,
  ): Promise<UserResponseDto> {
    return this.updateUser.execute({ id, email: body.email, name: body.name });
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a user' })
  @ApiNoContentResponse({ description: 'User deleted successfully' })
  @ApiNotFoundResponse({ description: 'User not found' })
  async remove(@Param('id') id: string): Promise<void> {
    return this.deleteUser.execute({ id });
  }
}
