import React, { useEffect, useState } from "react";
import type { Transaction } from "@/types";
import MonthlySummary from "@/components/MonthlySummary";
import TransactionList from "@/components/TransactionList";
import { Link } from "react-router-dom";
// import { transactions } from "@/data"; // ← もう使わない

const API = "http://localhost:4000/transactions";

export default function ListPage() {
  const [items, setItems] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(API);
        const data: Transaction[] = await res.json();
        // 日付降順に（今までと同じ見た目に）
        data.sort((a, b) => (a.date < b.date ? 1 : -1));
        setItems(data);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <p>読み込み中…</p>;

  return (
    <div className="container">
      <h1 style={{ margin: "0 0 12px 0" }}>家計簿（モック）</h1>
      <p className="subtle" style={{ marginTop: 0 }}>
        データは json-server のモックAPI です（登録/更新/削除は後日実装予定）
      </p>

      <div className="mb-4">
        <Link className="button hover:shadow-lg transition-all" to="/tx/new">
          ＋ 新規追加
        </Link>
      </div>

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
  );
}
