import { cn } from '../../lib/utils';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeClasses = {
  sm: 'w-5 h-5 border-2',
  md: 'w-8 h-8 border-2',
  lg: 'w-12 h-12 border-[3px]',
};

export default function Spinner({ size = 'md', className }: SpinnerProps) {
  return (
    <div
      className={cn(
        'rounded-full border-gold-300/20 border-t-gold-400 animate-spin',
        sizeClasses[size],
        className
      )}
    />
  );
}

export function FullPageSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-dark">
      <div className="flex flex-col items-center gap-4">
        <Spinner size="lg" />
        <p className="text-gold-400 text-sm tracking-widest uppercase animate-pulse">Loading...</p>
      </div>
    </div>
  );
}
