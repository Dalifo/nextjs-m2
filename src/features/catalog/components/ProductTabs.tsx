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
      <div className="flex flex-wrap gap-2 border-b border-stone-300">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.value;

          return (
            <Link
              key={tab.value}
              href={`/products/${slug}?tab=${tab.value}`}
              className={`border-b-2 px-4 py-3 text-sm font-bold transition ${
                isActive
                  ? "border-amber-500 text-emerald-950"
                  : "border-transparent text-slate-500 hover:border-stone-400 hover:text-slate-900"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>
      <div className="rounded-2xl border border-stone-300 bg-[#fffaf0] p-6 text-sm leading-7 text-slate-700 shadow-sm">
        {content.split("\n").map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </section>
  );
}
