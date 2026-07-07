"use client";

import { useState } from "react";
import { AmountInput } from "./AmountInput";
import { CategorySelect } from "./CategorySelect";
import { TransactionTypeToggle } from "./TransactionTypeToggle";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Panel } from "@/components/ui/Panel";
import { Textarea } from "@/components/ui/Textarea";
import { Toast } from "@/components/ui/Toast";
import type { Category, CategoryType } from "@/types/category";

type Errors = Partial<Record<"title" | "amount" | "categoryId" | "date", string>>;

export function TransactionForm({ categories }: { categories: Category[] }) {
  const [type, setType] = useState<CategoryType>("expense");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [date, setDate] = useState("2026-07-07");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [toast, setToast] = useState("");

  function validate() {
    const nextErrors: Errors = {};
    if (title.trim().length < 3) nextErrors.title = "Use at least 3 characters.";
    if (!amount || Number(amount) <= 0) nextErrors.amount = "Amount must be greater than 0.";
    if (!categoryId) nextErrors.categoryId = "Please select a category first.";
    if (!date) nextErrors.date = "Choose a valid date.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setToast("");
    if (!validate()) return;
    setToast(`${type === "income" ? "Income" : "Expense"} saved in the frontend demo.`);
    setTitle("");
    setAmount("");
    setCategoryId("");
    setNotes("");
  }

  return (
    <Panel className="mx-auto max-w-3xl">
      <form className="grid gap-6" onSubmit={handleSubmit} noValidate>
        <div>
          <h2 className="text-xl font-bold tracking-tight text-ink">Record a transaction</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">Designed for quick entry: choose the type, amount, category, and save without losing your flow.</p>
        </div>
        {toast ? <Toast message={toast} /> : null}
        <TransactionTypeToggle
          value={type}
          onChange={(nextType) => {
            setType(nextType);
            setCategoryId("");
          }}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <Input label="Title" placeholder="Lunch" value={title} onChange={(event) => setTitle(event.target.value)} error={errors.title} />
          <AmountInput value={amount} onChange={setAmount} error={errors.amount} />
          <CategorySelect categories={categories} type={type} value={categoryId} onChange={setCategoryId} error={errors.categoryId} />
          <Input label="Date" type="date" value={date} onChange={(event) => setDate(event.target.value)} error={errors.date} />
        </div>
        <Textarea label="Optional notes" placeholder="Add context if it helps future you." value={notes} onChange={(event) => setNotes(event.target.value)} />
        <div className="flex flex-col-reverse gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-end">
          <Button type="button" variant="ghost" onClick={() => { setTitle(""); setAmount(""); setCategoryId(""); setNotes(""); setErrors({}); }}>Clear</Button>
          <Button type="submit">Save Transaction</Button>
        </div>
      </form>
    </Panel>
  );
}
