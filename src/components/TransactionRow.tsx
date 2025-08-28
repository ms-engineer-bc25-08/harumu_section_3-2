import React from 'react'
import { Link } from 'react-router-dom'
import type { Transaction } from '@/types'
import { formatDateJa } from '@/utils/date'
import Amount from './Amount'

type Props = { tx: Transaction }
export default function TransactionRow({ tx }: Props) {
  return (
    <tr className="hoverable-row">
    <td><span className="badge">{formatDateJa(tx.date)}</span></td>
    <td>{tx.category}</td>
    <td className="subtle">{tx.memo ?? "..."}</td>
    <td style={{ textAlign: "right" }}>
      <Amount amount={tx.amount} type={tx.type} />
    </td>
    <td style={{ textAlign: "right" }}>
    <Link
    className="button hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
    to={`/tx/${tx.id}`}
    > 
    詳細
    </Link>
    </td>
  </tr>
  
  )
}
