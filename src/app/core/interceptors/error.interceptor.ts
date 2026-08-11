import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { ApiError } from '../models/api-error.model';
import { ConflictError, ValidationError, ValidationErrorDetail } from '../models/auth.models';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);

  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      const apiError = buildApiError(err);

      if (err.status === 401) {
        localStorage.removeItem('token');
        router.navigate(['/login']);
      }

      console.error(`[ErrorInterceptor] ${apiError.status} – ${apiError.message}`, apiError.raw);
      return throwError(() => apiError);
    })
  );
};

function buildApiError(err: HttpErrorResponse): ApiError {
  if (err.error instanceof ErrorEvent) {
    return {
      status: 0,
      message: 'A network error occurred. Please check your connection.',
      raw: err.error
    };
  }

  switch (err.status) {
    case 400:
      return {
        status: 400,
        message: extractMessage(err) ?? 'Bad request.',
        raw: err.error
      };

    case 401:
      return {
        status: 401,
        message: extractMessage(err) ?? 'Invalid email or password or session expired.',
        raw: err.error
      };

    case 403:
      return {
        status: 403,
        message: 'You do not have permission to perform this action.',
        raw: err.error
      };

    case 404:
      return {
        status: 404,
        message: 'The requested resource was not found.',
        raw: err.error
      };

    case 409: {
      const body = err.error as ConflictError;
      return {
        status: 409,
        message: body.detail ?? 'A conflict occurred with existing data.',
        raw: err.error
      };
    }

    case 422: {
      const body = err.error as ValidationError;
      const message = Array.isArray(body.detail)
        ? body.detail
          .map((d: ValidationErrorDetail) => `${d.loc.slice(-1)[0]}: ${d.msg}`)
          .join(' | ')
        : 'Validation error.';
      return { status: 422, message, raw: err.error };
    }

    case 500:
      return {
        status: 500,
        message: 'An internal server error occurred. Please try again later.',
        raw: err.error
      };

    default:
      return {
        status: err.status,
        message: extractMessage(err) ?? `Unexpected error (${err.status}).`,
        raw: err.error
      };
  }
}

function extractMessage(err: HttpErrorResponse): string | null {
  const body = err.error;
  if (!body) return null;
  if (typeof body.detail === 'string') return body.detail;
  if (body.error && typeof body.error.message === 'string') return body.error.message;
  if (typeof body.message === 'string') return body.message;
  return null;
}
