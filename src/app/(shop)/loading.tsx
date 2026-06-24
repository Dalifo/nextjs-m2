export default function Loading() {
  return (
    <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-8">
      <div className="topo-surface h-40 animate-pulse rounded-[1.5rem] border border-stone-300/80 bg-[#f8f3e8]" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="h-72 animate-pulse rounded-xl border border-stone-300/80 bg-[#fffaf0]"
          />
        ))}
      </div>
    </div>
  );
}
