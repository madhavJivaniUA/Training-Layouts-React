import { cn } from '../../../../lib/utils'

export const CenterBarBox = ({ className }: { className?: string }) => {
  return (
    <div className={cn("h-40 bg-neutral-100 rounded-sm border border-neutral-200",className)}></div>
  )
}
