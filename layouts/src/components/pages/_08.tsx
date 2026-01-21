import { LargeCard } from "./components/08/large-card"

export const _08 = () => {
  return (
    <div className="h-svh w-full flex flex-col overflow-hidden">
      <div className="h-14 flex flex-row items-center px-6 shrink-0 border-b border-neutral-200 gap-4">
        <div className="h-6 w-48 bg-neutral-200 rounded-sm"></div>
        <div className="flex-1"></div>
        <div className="flex flex-row -space-x-2">
          <div className="size-8 rounded-full bg-neutral-300 border-2 border-white"></div>
          <div className="size-8 rounded-full bg-neutral-300 border-2 border-white"></div>
          <div className="size-8 rounded-full bg-neutral-300 border-2 border-white"></div>
          <div className="size-8 rounded-full bg-neutral-300 border-2 border-white"></div>
        </div>
        <div className="h-8 w-24 rounded-sm bg-neutral-100"></div>
      </div>

      <div className="h-full bg-neutral-100 p-6 flex flex-row overflow-x-scroll gap-4">
        <LargeCard />
        <LargeCard />
        <LargeCard />
        <LargeCard />
        <LargeCard />
        <LargeCard />
        <LargeCard />
        <LargeCard />
        <LargeCard />
        <LargeCard />
        <LargeCard />
        <LargeCard />
        <LargeCard />
        <LargeCard />
        <LargeCard />
        <LargeCard />
        <LargeCard />
        <LargeCard />
        <LargeCard />
      </div>
    </div>
  )
}
