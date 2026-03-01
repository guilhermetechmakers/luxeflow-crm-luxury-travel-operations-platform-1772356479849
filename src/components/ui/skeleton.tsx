import { cn } from '@/lib/utils'

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  shape?: 'text' | 'circle' | 'rect'
}

export function Skeleton({
  className,
  shape = 'text',
  ...props
}: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-shimmer bg-gradient-to-r from-muted via-secondary to-muted bg-[length:200%_100%]',
        shape === 'text' && 'h-4 w-full rounded-md',
        shape === 'circle' && 'h-10 w-10 rounded-full',
        shape === 'rect' && 'h-24 w-full rounded-lg',
        className,
      )}
      {...props}
    />
  )
}
