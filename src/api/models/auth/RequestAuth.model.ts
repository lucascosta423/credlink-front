export interface LoginRequest {
  login: string
  password: string
}

export interface LoginResponse {
  token: string
}

export type User = {
  iss: string
  sub: string
  admin: string
  exp: number
}
