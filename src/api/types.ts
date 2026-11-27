export interface LoginResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}

export interface RegisterResponse {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
}

export interface ErrorResponse {
  message: string;
}

export type ValidationErrorResponse = Record<string, string[]>;
