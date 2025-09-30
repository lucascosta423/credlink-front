export interface RequestUserDTO {
  name: string
  email: string
  username: string
  password: string
  cpfCnpj: string
  phone: string
  idCrm: string
  idContrato: string
  role: 'user' | 'admin'
}

export interface ResponseUserDTO {
  id: number
  name: string
  email: string
  username: string
  cpfCnpj: string
  phone: string
  idCrm: string
  idContrato: number | null
  status: 'A' | 'I'
  role: 'USER' | 'ADMIN'
}
