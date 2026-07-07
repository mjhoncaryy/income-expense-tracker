import { Select } from "@/components/ui/Select";
import type { Category, CategoryType } from "@/types/category";

export function CategorySelect({
  categories,
  type,
  value,
  onChange,
  error,
}: {
  categories: Category[];
  type: CategoryType;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}) {
  const options = [
    { label: "Select category", value: "" },
    ...categories.filter((category) => category.type === type).map((category) => ({ label: category.name, value: category.id })),
  ];

  return <Select label="Category" value={value} onChange={(event) => onChange(event.target.value)} options={options} error={error} />;
}
