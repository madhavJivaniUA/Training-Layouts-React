import { cn } from '../../../../lib/utils'

export const SmallCard = ({className} : {className? : string}) => {
  return (
      <div className={cn("h-5 w-16 rounded-sm bg-neutral-200 shrink-0",className)}></div>
  )
}
