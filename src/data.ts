import type { Transaction } from './types'

export const transactions: Transaction[] = [
  { id: 'tx-001', date: '2025-06-02', category: '給与', type: 'income', amount: 320000, memo: '6月 給与' },
  { id: 'tx-002', date: '2025-06-03', category: '食費', type: 'expense', amount: 2200, memo: 'ランチ' },
  { id: 'tx-003', date: '2025-06-04', category: '交通', type: 'expense', amount: 560, memo: '電車' },
  { id: 'tx-004', date: '2025-06-05', category: '日用品', type: 'expense', amount: 1980 },
  { id: 'tx-005', date: '2025-06-08', category: '副収入', type: 'income', amount: 12000, memo: 'メルカリ' },

  { id: 'tx-006', date: '2025-07-01', category: '給与', type: 'income', amount: 320000, memo: '7月 給与' },
  { id: 'tx-007', date: '2025-07-02', category: '食費', type: 'expense', amount: 6400, memo: '夕食' },
  { id: 'tx-008', date: '2025-07-03', category: '住居', type: 'expense', amount: 88000, memo: '家賃' },
  { id: 'tx-009', date: '2025-07-05', category: '水道光熱', type: 'expense', amount: 9800, memo: '電気' },
  { id: 'tx-010', date: '2025-07-05', category: '水道光熱', type: 'expense', amount: 3200, memo: '水道' },
  { id: 'tx-011', date: '2025-07-08', category: '交際費', type: 'expense', amount: 12000 },
  { id: 'tx-012', date: '2025-07-10', category: 'その他収入', type: 'income', amount: 5000, memo: 'キャッシュバック' },

  { id: 'tx-013', date: '2025-08-01', category: '給与', type: 'income', amount: 330000, memo: '8月 給与' },
  { id: 'tx-014', date: '2025-08-03', category: '医療', type: 'expense', amount: 4200 },
  { id: 'tx-015', date: '2025-08-04', category: '交通', type: 'expense', amount: 560 },
  { id: 'tx-016', date: '2025-08-07', category: '食費', type: 'expense', amount: 999 },
  { id: 'tx-017', date: '2025-08-08', category: '特別収入', type: 'income', amount: 20000, memo: 'お祝い' },
  { id: 'tx-018', date: '2025-08-10', category: '教育', type: 'expense', amount: 12000, memo: '参考書' },
  { id: 'tx-019', date: '2025-08-12', category: '住居', type: 'expense', amount: 88000, memo: '家賃' },
  { id: 'tx-020', date: '2025-08-15', category: 'レジャー', type: 'expense', amount: 15000, memo: '映画・外食' }
]
