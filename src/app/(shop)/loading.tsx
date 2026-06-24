export default function Loading() {
  return (
    <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-12">
      <div className="h-8 w-48 animate-pulse rounded bg-stone-300" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="h-80 animate-pulse rounded-2xl border border-stone-300 bg-[#fffaf0]"
          />
        ))}
      </div>
    </div>
  );
}
