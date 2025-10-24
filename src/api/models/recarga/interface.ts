
export interface RecargaResponse {
  content: Recarga[],
  page: Page,
}

export interface CreateRecargaResponse {
  type: string,
  message: string,
  pix: Pix
}


export interface Pix {
  vencimento: string | undefined,
  pixCopiaECola: string,
  txid: string,
  username: string,
  status: string,
  value: string
}


export interface RequestRecarga {
  accountCode: string,
  value: string,
  obs: string,
}

export interface ResponseReceivedPix {
  status: string,
  amount: string,
}

export interface Recarga {
  id: number,
  txid: string,
  username: string,
  criacao: string,
  vencimento: string,
  pagamento: string,
  pixCopiaECola:string,
  status: string,
  accountCode: string,
  userAccountCode: string,
  value: string,
  obs: string,
}

export interface Page{
  number: number
  size: number
  totalElements: number
  totalPages: number
}

