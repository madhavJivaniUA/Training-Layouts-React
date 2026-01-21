import { cn } from '../../../../lib/utils'

export const LeftBarBox = ({className} : {className? : string}) => {
  return (
    <div className={cn("h-12 bg-neutral-200 rounded-sm",className)}></div>
  )
}
