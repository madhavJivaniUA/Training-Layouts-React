import { cn } from "../../../../lib/utils"

export const LeftCard = ({className} : {className? : string}) => {
  return (
      <div className={cn("w-full h-16 px-3 py-4 bg-neutral-50 gap-3 flex flex-row",className)}>
          <div className="h-10 w-10 bg-neutral-300 rounded-full shrink-0"></div>
          <div className="flex-1 flex flex-col gap-1">
              <div className="flex justify-between">
                  <div className="h-4 w-24 bg-neutral-200 rounded"></div>
                  <div className="h-3 w-10 bg-neutral-200 rounded"></div>
              </div>
              <div className="h-3 w-full bg-neutral-100 rounded"></div>
          </div>
      </div>
  )
}
