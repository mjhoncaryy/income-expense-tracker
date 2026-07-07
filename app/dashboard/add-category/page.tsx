import { CategoryForm } from "@/components/category/CategoryForm";
import { CategoryList } from "@/components/category/CategoryList";
import { mockCategories } from "@/lib/mock-data";

export default function AddCategoryPage() {
  return (
    <div className="grid gap-6">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold text-primary">Category setup</p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink">Keep categories clear enough for daily use.</h2>
        <p className="mt-3 text-sm leading-6 text-muted">Balanced categories make reports useful without turning the product into accounting software.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(22rem,1fr)] lg:items-start">
        <CategoryForm categories={mockCategories} />
        <CategoryList categories={mockCategories} />
      </div>
    </div>
  );
}
