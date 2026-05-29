import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { NotificationService } from '../services/notification.service';

/**
 * Global HTTP error interceptor.
 * Displays user-friendly messages for common error codes.
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const notifications = inject(NotificationService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      const message =
        error.error?.message ??
        (error.status === 0
          ? 'Could not reach the server. Is the backend running?'
          : `Server error ${error.status}`);

      notifications.error(message);
      return throwError(() => error);
    }),
  );
};
