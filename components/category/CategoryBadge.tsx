import { Badge } from "@/components/ui/Badge";
import type { Category } from "@/types/category";

export function CategoryBadge({ category }: { category: Category }) {
  return <Badge tone={category.type}>{category.icon} {category.name}</Badge>;
}
