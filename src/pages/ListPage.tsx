import React from 'react'
import { transactions } from '@/data'
import MonthlySummary from '@/components/MonthlySummary'
import TransactionList from '@/components/TransactionList'

export default function ListPage() {
  // 表示のみ：全件を一覧。上に月次サマリ。
  const items = [...transactions].sort((a,b) => a.date < b.date ? 1 : -1)
  return (
    <div className="container">
      <h1 style={{ margin: '0 0 12px 0' }}>家計簿（モック）</h1>
      <p className="subtle" style={{ marginTop: 0 }}>
        データはアプリ内モックです（登録/更新/削除は後日実装予定）
      </p>
      <div className="row" style={{ marginTop: 16 }}>
        <div className="col">
          <MonthlySummary items={items} />
        </div>
      </div>
      <div className="row" style={{ marginTop: 16 }}>
        <div className="col">
          <TransactionList items={items} />
        </div>
      </div>
    </div>
  )
}
