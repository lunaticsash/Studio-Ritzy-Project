export function ProjectsLoader({ percent }) {
  return (
    <div
      role="status"
      className="fixed inset-0 z-30 flex flex-col items-center justify-center gap-4 bg-ritzy-cream text-ritzy-burgundy"
    >
      <p className="font-times italic text-[1.5rem]">Getting the projects ready…</p>
      <div className="w-[220px] h-[6px] rounded-full bg-ritzy-blue overflow-hidden">
        <div className="h-full bg-ritzy-burgundy transition-[width] duration-300" style={{ width: `${percent}%` }} />
      </div>
      <p className="font-sans text-[0.9rem]">{percent}%</p>
    </div>
  );
}