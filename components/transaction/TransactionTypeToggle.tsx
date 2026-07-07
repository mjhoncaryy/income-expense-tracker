import { SegmentedControl } from "@/components/ui/SegmentedControl";
import type { CategoryType } from "@/types/category";

export function TransactionTypeToggle({ value, onChange }: { value: CategoryType; onChange: (value: CategoryType) => void }) {
  return (
    <SegmentedControl
      label="Transaction type"
      value={value}
      onChange={onChange}
      options={[
        { label: "Income", value: "income" },
        { label: "Expense", value: "expense" },
      ]}
    />
  );
}
