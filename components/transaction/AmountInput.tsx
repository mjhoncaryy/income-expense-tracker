import { Input } from "@/components/ui/Input";

export function AmountInput({ value, onChange, error }: { value: string; onChange: (value: string) => void; error?: string }) {
  return (
    <Input
      label="Amount"
      inputMode="numeric"
      placeholder="25000"
      value={value}
      error={error}
      onChange={(event) => onChange(event.target.value.replace(/[^0-9]/g, ""))}
    />
  );
}
