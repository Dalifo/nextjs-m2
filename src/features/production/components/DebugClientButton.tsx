"use client";

export function DebugClientButton() {
  function triggerDebugger() {
    debugger;
  }

  return (
    <button
      type="button"
      onClick={triggerDebugger}
      className="rounded-full bg-emerald-950 px-5 py-3 text-sm font-black text-white shadow-sm transition hover:bg-slate-950"
    >
      Declencher debugger front
    </button>
  );
}
