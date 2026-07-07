import { Select } from "@/components/ui/Select";

export function ReportFilter({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="w-full sm:w-56">
      <Select
        label="Period"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        options={[
          { label: "July 2026", value: "2026-07" },
          { label: "June 2026", value: "2026-06" },
          { label: "Empty period", value: "2026-05" },
        ]}
      />
    </div>
  );
}
