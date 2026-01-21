import { cn } from '../../../../lib/utils'

export const CenterBarBox = ({ className }: { className?: string }) => {
  return (
    <>
      <div className={cn("h-12 w-full rounded-sm px-2 py-3",className)}>
        <div className="flex flex-row h-full w-full rounded-sm gap-2 items-center ">
          <div className="size-5 bg-neutral-300 rounded-sm"></div>
          <div className="size-5 bg-neutral-300 rounded-sm"></div>
          <div className="h-4 w-32 bg-neutral-300 rounded-sm"></div>
          <div className="h-4 flex-1 bg-neutral-100 rounded-sm"></div>
          <div className="h-4 w-16 bg-neutral-100 rounded-sm"></div>
        </div>
      </div>
      <div className="h-px my-2 w-full bg-neutral-200 rounded-sm"></div>
    </>
  )
}
