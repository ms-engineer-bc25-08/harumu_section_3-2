export type TxType = 'income' | 'expense'

export type Transaction = {
  id: string
  date: string         // ISO: YYYY-MM-DD
  category: string
  memo?: string
  type: TxType
  amount: number       // 円
}
