import Link from "next/link";

type ProductTabsProps = {
  slug: string;
  activeTab: "description" | "specifications";
  description: string;
  specifications: string;
};

const tabs = [
  { value: "description", label: "Description" },
  { value: "specifications", label: "Spécifications" },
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
    <section className="grid gap-4">
      <div className="flex w-fit flex-wrap gap-1 rounded-full border border-stone-300/80 bg-[#fffaf0] p-1 shadow-sm">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.value;

          return (
            <Link
              key={tab.value}
              href={`/products/${slug}?tab=${tab.value}`}
              className={`rounded-full px-4 py-2 text-sm font-black transition ${
                isActive
                  ? "bg-emerald-950 text-white"
                  : "text-slate-500 hover:bg-stone-100 hover:text-slate-900"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>
      <div className="rounded-xl border border-stone-300/80 bg-[#fffaf0] p-5 text-sm leading-7 text-slate-700 shadow-sm sm:p-6">
        {content.split("\n").map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </section>
  );
}
