export interface LoginRequest {
  login: string
  password: string
}

export type User = {
  username: string
  admin: boolean
}
