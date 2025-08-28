// src/pages/DetailPage.tsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import type { Transaction } from "@/types";
import TransactionForm from "@/components/TransactionForm";

const API = "http://localhost:4000/transactions";

const empty: Transaction = {
  id: "",
  date: "",
  category: "",
  type: "expense",
  amount: 0,
  memo: "",
};

export default function DetailPage() {
  const { id } = useParams<{ id: string }>();
  const nav = useNavigate();
  const isNew = !id; // ← /tx/new では id が undefined なので true（新規）

  // new の場合は最初から空データ＆編集モード
  const [tx, setTx] = useState<Transaction | null>(isNew ? empty : null);
  const [edit, setEdit] = useState<boolean>(isNew);

  // 既存のときだけ API から取得
  useEffect(() => {
    if (!id || isNew) return;
    (async () => {
      const res = await fetch(`${API}/${id}`);
      setTx(res.ok ? await res.json() : null);
    })();
  }, [id, isNew]);

  // 保存（new=POST /transactions, 既存=PUT /transactions/:id）
  const handleSubmit = async (value: Transaction) => {
    if (isNew && !value.id) {
      alert("新規登録は ID を入力してください（例: tx-021）");
      return;
    }
    const url = isNew ? API : `${API}/${id}`;
    const method = isNew ? "POST" : "PUT";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(value),
    });
    if (!res.ok) {
      const msg = await res.text().catch(() => "");
      alert(`保存に失敗しました: ${res.status}\n${msg}`);
      return;
    }
    nav("/");
  };

  // 読み込み中ガードは「既存のときだけ」
  if (!isNew && !tx) return <p>読み込み中…</p>;

  return (
    <div className="container">
      <button className="button mb-2" onClick={() => nav(-1)}>← 一覧へ</button>
      <h2 className="text-xl font-bold mb-4">{isNew ? "新規登録" : "取引詳細"}</h2>

      {edit ? (
        <TransactionForm
          initial={tx ?? empty}               // ← new でも必ず初期値が入る
          onSubmit={handleSubmit}
          submitLabel={isNew ? "登録する" : "更新する"}
        />
      ) : (
        <div className="space-y-1">
          <div>日付：{tx!.date}</div>
          <div>カテゴリ：{tx!.category}</div>
          <div>タイプ：{tx!.type}</div>
          <div>金額：{tx!.amount.toLocaleString()}円</div>
          <div>メモ：{tx!.memo}</div>
          <button className="button mt-3" onClick={() => setEdit(true)}>更新</button>
          <div className="mt-2">
            <Link className="button subtle" to="/tx/new">＋ 新規登録へ</Link>
          </div>
        </div>
      )}
    </div>
  );
}
