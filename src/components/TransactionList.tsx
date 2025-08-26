import React from 'react'
import type { Transaction } from '@/types'
import TransactionRow from './TransactionRow'

type Props = { items: Transaction[] }
export default function TransactionList({ items }: Props) {
  return (
    <div className="card">
      <div className="header">
        <h2>入出金履歴</h2>
        <span className="subtle">{items.length} 件</span>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>日付</th>
            <th>カテゴリ</th>
            <th>メモ</th>
            <th style={{ textAlign: 'right' }}>金額</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {items.map(tx => <TransactionRow key={tx.id} tx={tx} />)}
        </tbody>
      </table>
    </div>
  )
}
