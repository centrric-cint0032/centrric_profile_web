export function SectionBadge({ title, className = '' }: { title: string, className?: string }) {
  return (
    <div className={`flex items-center gap-2 mb-4 ${className}`}>
      <div className="w-3 h-3 bg-brand-blue flex-shrink-0" />
      <span className="text-brand-muted text-sm font-bold tracking-widest uppercase">
        {title}
      </span>
    </div>
  );
}
