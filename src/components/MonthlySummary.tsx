import React, { useMemo } from 'react'
import type { Transaction } from '@/types'
import { toYm } from '@/utils/date'

type Row = {
  ym: string
  income: number
  expense: number
  net: number
}

type Props = { items: Transaction[] }

export default function MonthlySummary({ items }: Props) {
  const rows: Row[] = useMemo(() => {
    const byMonth = new Map<string, Row>()
    for (const tx of items) {
      const ym = toYm(tx.date)
      if (!byMonth.has(ym)) byMonth.set(ym, { ym, income: 0, expense: 0, net: 0 })
      const row = byMonth.get(ym)!
      if (tx.type === 'income') {
        row.income += tx.amount
        row.net += tx.amount
      } else {
        row.expense += tx.amount
        row.net -= tx.amount
      }
    }
    return Array.from(byMonth.values()).sort((a,b) => a.ym < b.ym ? 1 : -1)
  }, [items])

  const fmt = (n: number) => n.toLocaleString('ja-JP') + '円'

  return (
    <div className="card">
      <div className="header">
        <h2>月次サマリ（入金 / 出金 / 差額）</h2>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>年月</th>
            <th style={{ textAlign: 'right' }}>入金</th>
            <th style={{ textAlign: 'right' }}>出金</th>
            <th style={{ textAlign: 'right' }}>差額</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.ym}>
              <td><span className="badge">{r.ym}</span></td>
              <td style={{ textAlign: 'right' }} className="tot-income">{fmt(r.income)}</td>
              <td style={{ textAlign: 'right' }} className="tot-expense">{fmt(r.expense)}</td>
              <td style={{ textAlign: 'right' }} className="tot-net">{fmt(r.net)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
