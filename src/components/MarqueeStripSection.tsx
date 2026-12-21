const MARQUEE_ITEMS = [
  "Preschools & Daycares",
  "K12 Schools",
  "Colleges & Institutes",
  "Student Management",
  "Live Attendance Tracking",
  "Fee Schedules & Digital Receipts",
  "Academic Management",
  "Parent & Faculty Communication",
  "Reports & Analytics",
  "Customised & Ready Made Setups",
  "Qodo Mobile App",
];

function MarqueeTrack({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-8 sm:gap-10 pr-8 sm:pr-10"
    >
      {MARQUEE_ITEMS.map((item) => (
        <div key={item} className="flex items-center gap-8 sm:gap-10 shrink-0">
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-white/95 whitespace-nowrap">
            {item}
          </span>
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rounded-full bg-[#FBBF24] shrink-0"
          />
        </div>
      ))}
    </div>
  );
}

export function MarqueeStripSection() {
  return (
    <section
      aria-label="Platform highlights"
      className="relative overflow-hidden bg-[#071A3D] border-y border-[#0A2F6E] py-3.5 sm:py-4 select-none marquee-wrapper"
    >
      {/* Smooth edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-24 bg-gradient-to-r from-[#071A3D] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-24 bg-gradient-to-l from-[#071A3D] to-transparent"
      />

      <div className="flex w-max animate-marquee">
        <MarqueeTrack />
        <MarqueeTrack hidden />
      </div>
    </section>
  );
}
