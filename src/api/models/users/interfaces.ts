export interface RequestUserDTO {
  name: string
  email: string
  username: string
  password: string
  cpfCnpj: string
  phone: string
  idCrm: string
  idContrato: string
}

export interface RequestAdminDTO {
  name: string
  email: string
  username: string
  password: string
}

export interface ResponseUserDTO {
content: User[]
page: Page
}

export interface ResponseAccountCodes{
  accounts: accountCode[]
}

export interface accountCode{
  accountCode: string,
  credito: string
}

export interface Response {
  type: string,
  message: string
}

export interface User {
  id: number
  identifier: string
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

export interface Page{
  number: number
  size: number
  totalElements: number
  totalPages: number
}
