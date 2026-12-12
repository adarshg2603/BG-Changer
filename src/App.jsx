import { useState } from "react";

const PRESETS = [
  { id: "red", name: "Red", kind: "Solid", background: "red" },
  { id: "green", name: "Green", kind: "Solid", background: "green" },
  { id: "blue", name: "Blue", kind: "Solid", background: "blue" },
  { id: "yellow", name: "Yellow", kind: "Solid", background: "yellow" },
  { id: "purple", name: "Purple", kind: "Solid", background: "purple" },
  { id: "olive", name: "Olive", kind: "Solid", background: "olive" },
  { id: "skyblue", name: "Skyblue", kind: "Solid", background: "skyblue" },
  { id: "teal", name: "Teal", kind: "Solid", background: "teal" },
  { id: "orange", name: "Orange", kind: "Solid", background: "orange" },
  {
    id: "sunset",
    name: "Sunset",
    kind: "Gradient",
    background: "linear-gradient(135deg, #ff6b6b 0%, #feca57 100%)",
  },
  {
    id: "ocean",
    name: "Ocean",
    kind: "Gradient",
    background: "linear-gradient(135deg, #0093e9 0%, #80d0c7 100%)",
  },
  {
    id: "aurora",
    name: "Aurora",
    kind: "Gradient",
    background:
      "linear-gradient(135deg, #4158d0 0%, #c850c0 50%, #ffcc70 100%)",
  },
  {
    id: "emerald",
    name: "Emerald",
    kind: "Gradient",
    background: "linear-gradient(135deg, #0f9b0f 0%, #00d2ff 100%)",
  },
  {
    id: "midnight",
    name: "Midnight",
    kind: "Gradient",
    background:
      "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)",
  },
];

const SOLID_PRESETS = PRESETS.filter((preset) => preset.kind === "Solid");
const GRADIENT_PRESETS = PRESETS.filter((preset) => preset.kind === "Gradient");

function SwatchDot({ preset, isActive, onSelect }) {
  return (
    <button
      type="button"
      aria-label={`${preset.name} (${preset.kind})`}
      aria-pressed={isActive}
      title={`${preset.name} · ${preset.kind}`}
      onClick={() => onSelect(preset.id)}
      style={{ background: preset.background }}
      className={`group relative h-7 w-7 shrink-0 cursor-pointer rounded-full border border-white/20 transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 ${
        isActive
          ? "scale-110 ring-2 ring-white ring-offset-2 ring-offset-zinc-950 shadow-lg shadow-black/40"
          : "opacity-85 hover:-translate-y-0.5 hover:scale-110 hover:opacity-100 active:scale-95"
      }`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-zinc-900/95 px-2 py-0.5 text-[11px] font-medium text-zinc-100 opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        {preset.name}
      </span>
    </button>
  );
}

function App() {
  const [selectedId, setSelectedId] = useState("olive");
  const activePreset =
    PRESETS.find((preset) => preset.id === selectedId) ?? PRESETS[0];

  return (
    <main
      className="relative min-h-screen w-full overflow-hidden transition-[background-color] duration-500 ease-out"
      style={{ background: activePreset.background }}
    >
      {/* Subtle ambient highlight for depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.18),transparent_60%)]"
      />

      {/* Active preset readout */}
      <div className="relative flex min-h-screen items-center justify-center px-4 pb-28">
        <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-zinc-950/85 px-5 py-2.5 text-zinc-100 shadow-2xl shadow-black/30 backdrop-blur-xl transition-all duration-300">
          <span
            aria-hidden="true"
            className="h-4 w-4 rounded-full border border-white/25 shadow-inner"
            style={{ background: activePreset.background }}
          />
          <span className="text-[11px] font-medium uppercase tracking-widest text-zinc-400">
            {activePreset.kind}
          </span>
          <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
          <span className="text-sm font-semibold tracking-tight text-white">
            {activePreset.name}
          </span>
        </div>
      </div>

      {/* Dark Command Bar */}
      <nav
        aria-label="Background color and gradient presets"
        className="fixed inset-x-0 bottom-6 z-10 flex justify-center px-4 sm:bottom-10"
      >
        <div className="flex max-w-full flex-wrap items-center justify-center gap-2.5 rounded-3xl border border-white/15 bg-zinc-950/90 px-4 py-3 shadow-2xl shadow-black/45 backdrop-blur-xl sm:flex-nowrap sm:rounded-full sm:px-5">
          <div
            role="group"
            aria-label="Solid colors"
            className="flex flex-wrap items-center justify-center gap-2.5"
          >
            {SOLID_PRESETS.map((preset) => (
              <SwatchDot
                key={preset.id}
                preset={preset}
                isActive={preset.id === activePreset.id}
                onSelect={setSelectedId}
              />
            ))}
          </div>

          <span
            aria-hidden="true"
            className="hidden h-5 w-px bg-white/15 sm:mx-1 sm:block"
          />

          <div
            role="group"
            aria-label="Gradient presets"
            className="flex flex-wrap items-center justify-center gap-2.5"
          >
            {GRADIENT_PRESETS.map((preset) => (
              <SwatchDot
                key={preset.id}
                preset={preset}
                isActive={preset.id === activePreset.id}
                onSelect={setSelectedId}
              />
            ))}
          </div>
        </div>
      </nav>
    </main>
  );
}

export default App;
