import { cn } from "../../../../lib/utils"

export const Card = ({className} : {className? : string}) => {
  return (
      <div className={cn("h-14 border-b border-neutral-100 flex items-center px-4 hover:bg-neutral-50",className)}>
          <div className="w-12 h-5 bg-neutral-200 rounded"></div>
          <div className="w-48 h-5 bg-neutral-100 rounded ml-4"></div>
          <div className="w-40 h-5 bg-neutral-100 rounded ml-4"></div>
          <div className="w-32 h-5 bg-neutral-100 rounded ml-4"></div>
          <div className="w-32 h-5 bg-neutral-100 rounded ml-4"></div>
          <div className="w-24 h-5 bg-neutral-200 rounded ml-4"></div>
          <div className="flex-1"></div>
          <div className="w-20 flex gap-2">
              <div className="h-6 w-6 bg-neutral-200 rounded"></div>
              <div className="h-6 w-6 bg-neutral-200 rounded"></div>
          </div>
      </div>
  )
}
