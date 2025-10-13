
export interface RequestIntegracao {
  name: string
  tokenApi: string
  urlApi: string
  username: string
  password: string
  idContaBanco: string
  idContaContabil: string
  idProduto: string
  type: string
}


export interface IntegracoesResponse {
  content: Integracao[]
  page: Page
}

export interface Integracao {
  id: number
  name: string
  tokenApi: string
  urlApi: string
  identifier: string
  username: string
  idContaBanco: string
  idContaContabil: string
  idProduto: string
  type: string
  status: string
}

export interface Page{
  number: number
  size: number
  totalElements: number
  totalPages: number
}
