import { CpuIcon } from '@phosphor-icons/react/dist/ssr';

export function ProductPlaceholder({ size = 80 }: { size?: number }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <CpuIcon size={size} weight="duotone" className="text-ink/70" />
    </div>
  );
}
