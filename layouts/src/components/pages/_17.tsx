import { SideCard } from "./components/17/side-card"

export const _17 = () => {
  return (
    <div className="h-svh w-full flex flex-row overflow-hidden">
      <div className="w-72 flex flex-col border-r border-neutral-200 h-full shrink-0">
        <div className="h-14 border-b border-neutral-200 px-6 flex flex-row items-center shrink-0">
          <div className="h-6 w-32 rounded-sm bg-neutral-200"></div>
        </div>

        <div className="p-4">
          <div className="h-10 bg-neutral-900 rounded mb-4"></div>
        </div>

        <div className="flex-1 p-4 pt-0 flex flex-col gap-2 overflow-y-auto">
          <SideCard />
          <SideCard />
          <SideCard />
          <SideCard />
          <SideCard />
        </div>

      </div>
      <div className="flex flex-col flex-1 h-full">
        <div className="h-14 border-b border-neutral-200 px-6 flex flex-row items-center justify-center gap-4 shrink-0">
          <div className="size-8 rounded-sm bg-neutral-200"></div>
          <div className="size-8 rounded-sm bg-neutral-200"></div>
          <div className="size-8 rounded-sm bg-neutral-900"></div>
          <div className="size-8 rounded-sm bg-neutral-200"></div>
        </div>

        <div className="flex-1 bg-neutral-200 flex flex-row justify-center items-center p-8">
          <div className="bg-white rounded-xl p-8 w-full max-w-xl">
            <div className="h-6 w-3/4 bg-neutral-200 rounded-sm mb-6"></div>
            <div className="flex flex-col gap-4">
              <div className="h-12 bg-neutral-100 rounded-sm"></div>
              <div className="h-12 bg-neutral-100 rounded-sm"></div>
              <div className="flex gap-3 mt-4">
                <div className="h-10 flex-1 bg-neutral-200 rounded-sm"></div>
                <div className="h-10 flex-1 bg-neutral-900 rounded-sm"></div>
              </div>
            </div>
          </div>
        </div>

      </div>
      <div className="w-72 flex flex-col border-l border-neutral-200 h-full shrink-0">
        <div className="h-14 border-b border-neutral-200 px-6 flex flex-row items-center shrink-0">
          <div className="h-5 w-24 rounded-sm bg-neutral-200"></div>
        </div>

        <div className="flex-1 p-4 flex flex-col gap-4 overflow-y-auto">
          <div className="flex flex-col gap-2">
            <div className="h-4 w-16 bg-neutral-200 rounded-sm"></div>
            <div className="h-10 bg-neutral-100 rounded-sm"></div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="h-4 w-20 bg-neutral-200 rounded-sm"></div>
            <div className="h-10 bg-neutral-100 rounded-sm"></div>
          </div>
          <div className="flex items-center justify-between">
            <div className="h-4 w-20 bg-neutral-200 rounded-sm"></div>
            <div className="h-6 w-10 bg-neutral-300 rounded-full"></div>
          </div>
          <div className="flex items-center justify-between">
            <div className="h-4 w-24 bg-neutral-200 rounded-sm"></div>
            <div className="h-6 w-10 bg-neutral-900 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  )
}
