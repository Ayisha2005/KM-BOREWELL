export interface AuthPayload {
  sub: string;
  email: string;
  fullName: string;
  role: 'super_admin' | 'admin' | 'editor';
}

export class AppError extends Error {
  statusCode: number;
  details?: unknown;

  constructor(statusCode: number, message: string, details?: unknown) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
  }
}

export interface ProductSpecInput {
  spec_label: string;
  spec_value: string;
  display_order?: number;
}
