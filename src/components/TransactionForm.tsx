import React, { useEffect, useState } from "react";
import type { Transaction } from "@/types";

type Props = {
  initial?: Partial<Transaction> | null;
  onSubmit: (value: Transaction) => Promise<void> | void;
  submitLabel?: string;
};

const empty: Transaction = {
  id: "",
  date: "",
  category: "",
  type: "expense",
  amount: 0,
  memo: "",
};

export default function TransactionForm({ initial, onSubmit, submitLabel = "保存" }: Props) {
  const [form, setForm] = useState<Transaction>(empty);

  // 既存データを受け取ったら初期化（要件の useEffect）
  useEffect(() => {
    setForm((prev) => ({ ...prev, ...empty, ...(initial ?? {}) }));
  }, [initial]);

  // 入力変更ハンドラ
  const update = (key: keyof Transaction) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const v = key === "amount" ? Number(e.target.value || 0) : e.target.value;
    setForm((f) => ({ ...f, [key]: v }));
  };

  // 送信
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(form);
  };

  return (
    <form onSubmit={submit} className="space-y-2 max-w-sm">
      {/* 新規時だけID入力を許可（既存はそのまま固定） */}
      <div>
        <label className="block text-sm">ID（新規登録時は手入力）</label>
        <input
          value={form.id}
          onChange={update("id")}
          className="input"
          disabled={Boolean(initial?.id)}
        />
      </div>
      <div>
        <label className="block text-sm">日付</label>
        <input type="date" value={form.date} onChange={update("date")} className="input" />
      </div>
      <div>
        <label className="block text-sm">カテゴリ</label>
        <input value={form.category} onChange={update("category")} className="input" />
      </div>
      <div>
        <label className="block text-sm">タイプ</label>
        <select value={form.type} onChange={update("type")} className="input">
          <option value="income">income</option>
          <option value="expense">expense</option>
        </select>
      </div>
      <div>
        <label className="block text-sm">金額</label>
        <input type="number" value={form.amount} onChange={update("amount")} className="input" />
      </div>
      <div>
        <label className="block text-sm">メモ</label>
        <input value={form.memo} onChange={update("memo")} className="input" />
      </div>

      <button className="button hover:shadow-lg transition-all" type="submit">
        {submitLabel}
      </button>
    </form>
  );
}
