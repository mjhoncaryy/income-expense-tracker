import { Panel } from "@/components/ui/Panel";
import { Badge } from "@/components/ui/Badge";
import type { Category } from "@/types/category";

export function CategoryList({ categories }: { categories: Category[] }) {
  return (
    <Panel>
      <h2 className="text-lg font-bold tracking-tight text-ink">Existing categories</h2>
      <p className="mt-1 text-sm leading-6 text-muted">Keep the list short enough that choosing a category stays quick.</p>
      <ul className="mt-5 grid gap-3">
        {categories.map((category) => (
          <li key={category.id} className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-canvas px-4 py-3">
            <span className="font-semibold text-ink">{category.icon} {category.name}</span>
            <Badge tone={category.type}>{category.type}</Badge>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
