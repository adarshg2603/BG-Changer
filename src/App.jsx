import { useState } from "react";

const COLORS = [
  { name: "Red", value: "red", textClass: "text-white" },
  { name: "Green", value: "green", textClass: "text-white" },
  { name: "Blue", value: "blue", textClass: "text-white" },
  { name: "Yellow", value: "yellow", textClass: "text-slate-900" },
  { name: "Purple", value: "purple", textClass: "text-white" },
  { name: "Olive", value: "olive", textClass: "text-white" },
  { name: "Skyblue", value: "skyblue", textClass: "text-slate-900" },
  { name: "Teal", value: "teal", textClass: "text-white" },
  { name: "Orange", value: "orange", textClass: "text-slate-900" },
];

function App() {
  const [color, setColor] = useState("olive");
  const activeColor = COLORS.find((item) => item.value === color) ?? COLORS[0];

  return (
    <main
      className="relative min-h-screen w-full overflow-hidden transition-colors duration-500 ease-out"
      style={{ backgroundColor: activeColor.value }}
    >
      {/* Subtle ambient highlight for depth without altering the chosen color */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.22),transparent_60%)]"
      />

      {/* Current color badge */}
      <div className="relative flex min-h-screen items-center justify-center px-4 pb-28">
        <div className="inline-flex items-center gap-3 rounded-full border border-white/40 bg-white/75 px-5 py-2.5 shadow-xl shadow-black/10 backdrop-blur-xl transition-all duration-300">
          <span
            aria-hidden="true"
            className="h-4 w-4 rounded-full border border-black/15 shadow-inner transition-colors duration-300"
            style={{ backgroundColor: activeColor.value }}
          />
          <span className="text-xs font-medium uppercase tracking-widest text-slate-600">
            Background
          </span>
          <span className="h-3.5 w-px bg-slate-300/80" aria-hidden="true" />
          <span className="text-sm font-semibold tracking-tight text-slate-900">
            {activeColor.name}
          </span>
        </div>
      </div>

      {/* Floating glass dock */}
      <nav
        aria-label="Background color presets"
        className="fixed inset-x-0 bottom-6 z-10 flex justify-center px-4 sm:bottom-10"
      >
        <div className="flex max-w-full flex-wrap items-center justify-center gap-2 rounded-3xl border border-white/45 bg-white/75 px-3.5 py-2.5 shadow-2xl shadow-black/15 backdrop-blur-xl sm:gap-2.5 sm:rounded-full sm:px-4 sm:py-3">
          {COLORS.map((item) => {
            const isActive = item.value === activeColor.value;

            return (
              <button
                key={item.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => setColor(item.value)}
                style={{ backgroundColor: item.value }}
                className={`cursor-pointer select-none rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 sm:px-4 sm:py-2 sm:text-sm ${item.textClass} ${
                  isActive
                    ? "scale-105 shadow-md ring-2 ring-slate-900/85 ring-offset-2 ring-offset-white/80"
                    : "opacity-90 shadow-sm hover:scale-105 hover:opacity-100 active:scale-95"
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>
      </nav>
    </main>
  );
}

export default App;
