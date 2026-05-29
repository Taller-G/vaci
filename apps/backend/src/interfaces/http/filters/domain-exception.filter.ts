import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Response } from 'express';
import { DomainValidationError } from '../../../domain/exceptions/domain-validation.error';
import { NotFoundError } from '../../../domain/exceptions/not-found.error';

/**
 * DomainExceptionFilter — maps domain exceptions to HTTP responses.
 * Controllers stay clean; error translation lives here.
 */
@Catch(DomainValidationError, NotFoundError)
export class DomainExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(DomainExceptionFilter.name);

  catch(exception: DomainValidationError | NotFoundError, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    const status =
      exception instanceof NotFoundError ? HttpStatus.NOT_FOUND : HttpStatus.BAD_REQUEST;

    this.logger.warn(`[${exception.name}] ${exception.message}`);

    response.status(status).json({
      statusCode: status,
      error: exception.name,
      message: exception.message,
      timestamp: new Date().toISOString(),
    });
  }
}
