import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { transactions } from '@/data'
import Amount from '@/components/Amount'
import { formatDateJa } from '@/utils/date'

export default function DetailPage() {
  const { id } = useParams<{ id: string }>()
  const tx = transactions.find(t => t.id === id)

  if (!tx) {
    return (
      <div className="container">
        <div className="card">
          <div className="header">
            <h2>明細が見つかりませんでした</h2>
          </div>
          <div style={{ padding: 20 }}>
            <Link className="button" to="/">一覧に戻る</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="card">
        <div className="header">
          <h2>入出金の詳細</h2>
          <Link className="button" to="/">← 一覧へ</Link>
        </div>
        <dl className="detail">
          <dt>ID</dt><dd>{tx.id}</dd>
          <dt>日付</dt><dd>{formatDateJa(tx.date)}</dd>
          <dt>区分</dt><dd>{tx.type === 'income' ? '入金' : '出金'}</dd>
          <dt>カテゴリ</dt><dd>{tx.category}</dd>
          <dt>金額</dt>
          <dd><Amount amount={tx.amount} type={tx.type} withSign /></dd>
          <dt>メモ</dt><dd>{tx.memo ?? '-'}</dd>
        </dl>
        <hr className="sep" />
        <div style={{ padding: 16 }}>
          <span className="subtle">※ 表示のみ（編集機能は未実装）</span>
        </div>
      </div>
    </div>
  )
}
