import React from 'react'
import type { TxType } from '@/types'

type Props = { amount: number; type: TxType; withSign?: boolean }
export default function Amount({ amount, type, withSign = true }: Props) {
  const sign = type === 'income' ? '+' : '-'
  const className = type === 'income' ? 'tot-income' : 'tot-expense'
  const formatted = amount.toLocaleString('ja-JP')
  return <span className={className}>{withSign ? `${sign}` : ''}{formatted}円</span>
}
