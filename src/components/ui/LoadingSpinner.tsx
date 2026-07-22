export function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="relative w-12 h-12">
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-full bg-indigo-500/30 blur-md animate-pulse" />
        {/* Spinner rings */}
        <div className="absolute inset-0 rounded-full border-2 border-white/10" />
        <div className="absolute inset-0 rounded-full border-2 border-indigo-400 border-t-transparent animate-spin" />
      </div>
      <p className="text-sm font-medium text-slate-300 animate-pulse">Loading scheduling experience...</p>
    </div>
  );
}
