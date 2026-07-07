"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Panel } from "@/components/ui/Panel";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { Toast } from "@/components/ui/Toast";
import type { Category, CategoryType } from "@/types/category";

export function CategoryForm({ categories }: { categories: Category[] }) {
  const [name, setName] = useState("");
  const [type, setType] = useState<CategoryType>("expense");
  const [icon, setIcon] = useState("•");
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setToast("");
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setError("Use at least 2 characters.");
      return;
    }
    const duplicate = categories.some((category) => category.type === type && category.name.toLowerCase() === trimmed.toLowerCase());
    if (duplicate) {
      setError("That category already exists for this type.");
      return;
    }
    setError("");
    setToast(`${trimmed} is ready in this frontend demo.`);
    setName("");
    setIcon("•");
  }

  return (
    <Panel>
      <form className="grid gap-6" onSubmit={handleSubmit} noValidate>
        <div>
          <h2 className="text-xl font-bold tracking-tight text-ink">Create category</h2>
          <p className="mt-2 text-sm leading-6 text-muted">Short, familiar category names make transaction entry faster.</p>
        </div>
        {toast ? <Toast message={toast} /> : null}
        <Input label="Category name" placeholder="Food" value={name} onChange={(event) => setName(event.target.value)} error={error} />
        <SegmentedControl
          label="Category type"
          value={type}
          onChange={setType}
          options={[
            { label: "Income", value: "income" },
            { label: "Expense", value: "expense" },
          ]}
        />
        <Input label="Optional icon" placeholder="•" value={icon} onChange={(event) => setIcon(event.target.value.slice(0, 2))} />
        <div className="border-t border-line pt-5">
          <Button type="submit" className="w-full sm:w-auto">Save Category</Button>
        </div>
      </form>
    </Panel>
  );
}
