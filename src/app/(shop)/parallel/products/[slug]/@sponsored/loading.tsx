export default function SponsoredSlotLoading() {
  return (
    <section className="grid gap-4">
      <div className="h-7 w-72 rounded bg-slate-900/10" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-64 rounded-xl border border-stone-300/80 bg-[#fffaf0]"
          />
        ))}
      </div>
    </section>
  );
}
