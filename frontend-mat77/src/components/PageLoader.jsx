export default function PageLoader() {
  return (
    <div className="min-h-screen bg-[#030f07] flex items-center justify-center" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-6">
        <div className="relative h-14 w-14">
          <span className="absolute inset-0 rounded-full border-2 border-[#2d7a3a]/30" />
          <span className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#a8d5a2] animate-spin" />
          <span className="absolute inset-3 rounded-full bg-[#1a5c2a]/80" />
        </div>
        <p className="text-[#6ab87a] text-[11px] font-semibold tracking-[0.4em] uppercase">MAT77</p>
        <span className="sr-only">Loading</span>
      </div>
    </div>
  )
}
