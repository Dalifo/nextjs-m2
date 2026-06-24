import Link from "next/link";

type ProductTabsProps = {
  slug: string;
  activeTab: "description" | "specifications";
  description: string;
  specifications: string;
};

const tabs = [
  { value: "description", label: "Description" },
  { value: "specifications", label: "Specifications" },
] as const;

export function ProductTabs({
  slug,
  activeTab,
  description,
  specifications,
}: ProductTabsProps) {
  const content =
    activeTab === "specifications" ? specifications : description;

  return (
    <section className="grid gap-5">
      <div className="flex flex-wrap gap-2 border-b border-zinc-200">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.value;

          return (
            <Link
              key={tab.value}
              href={`/products/${slug}?tab=${tab.value}`}
              className={`border-b-2 px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "border-emerald-600 text-emerald-700"
                  : "border-transparent text-zinc-500 hover:border-zinc-300 hover:text-zinc-900"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>
      <div className="rounded-lg border border-zinc-200 bg-white p-5 text-sm leading-7 text-zinc-700">
        {content.split("\n").map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </section>
  );
}
