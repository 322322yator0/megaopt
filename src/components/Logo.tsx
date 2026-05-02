import Link from 'next/link';

export function Logo({ className = '', invert = false }: { className?: string; invert?: boolean }) {
  return (
    <Link href="/" className={`block ${className}`} aria-label="МегаОпт — на главную">
      <div className="flex flex-col leading-none">
        <span
          className={`font-extrabold text-[22px] tracking-tight ${invert ? 'text-white' : 'text-ink'}`}
        >
          МЕГА<span className="text-copper">ОПТ</span>
        </span>
        <span
          className={`text-[10px] uppercase tracking-[0.08em] font-medium mt-1 ${
            invert ? 'text-cream-400/70' : 'text-muted-400'
          }`}
        >
          Приборы и инструменты с 2001 года
        </span>
      </div>
    </Link>
  );
}
