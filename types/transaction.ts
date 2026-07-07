import type { CategoryType } from "./category";

export type Transaction = {
  id: string;
  type: CategoryType;
  title: string;
  amount: number;
  categoryId: string;
  transactionDate: string;
  notes?: string;
};
