export interface SignUpRequest {
  email: string;
  first_name: string;
  last_name: string;
  password: string;
}

export interface UserResponse {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface SignUpResponse {
  message: string;
  user: UserResponse;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
  user: UserResponse;
}

export interface ValidationErrorDetail {
  loc: string[];
  msg: string;
  type: string;
}

export interface ConflictError {
  detail: string;
}

export interface ValidationError {
  detail: ValidationErrorDetail[];
}
