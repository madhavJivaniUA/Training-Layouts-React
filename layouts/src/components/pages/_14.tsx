import { Score } from "./components/14/score"
import { SideBarScore } from "./components/14/sidebar-score"

export const _14 = () => {
  return (
    <div className="h-svh w-full flex flex-col overflow-hidden">
      <div className="h-14 flex flex-row items-center px-6 gap-4 bg-neutral-900">
        <div className="h-6 w-24 bg-neutral-700 rounded-sm"></div>
        <div className="flex flex-row gap-4">
          <div className="h-6 w-16 bg-neutral-800 rounded-sm"></div>
          <div className="h-6 w-16 bg-neutral-800 rounded-sm"></div>
          <div className="h-6 w-16 bg-neutral-800 rounded-sm"></div>
          <div className="h-6 w-16 bg-neutral-800 rounded-sm"></div>
          <div className="h-6 w-16 bg-neutral-800 rounded-sm"></div>
        </div>
        <div className="flex-1"></div>
        <div className="size-8 bg-neutral-700 rounded-sm"></div>
      </div>
      <div className="p-4 bg-neutral-800">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-row items-center justify-between">
            <div className="flex flex-row items-center gap-4">
              <div className="size-12 bg-neutral-600 rounded-sm"></div>
              <div className="flex flex-col gap-1">
                <div className="h-5 w-20 bg-neutral-600 rounded-sm"></div>
                <div className="h-8 w-32 bg-neutral-500 rounded-sm"></div>
              </div>
            </div>
            <div>
              <div className="h-4 w-16 bg-neutral-600 rounded-sm mx-auto mb-2"></div>
              <div className="h-6 w-24 bg-red-500/30 rounded-sm"></div>
            </div>
            <div className="flex flex-row items-center gap-4">
              <div className="flex flex-col gap-1 items-end">
                <div className="h-5 w-20 bg-neutral-600 rounded-sm"></div>
                <div className="h-8 w-32 bg-neutral-500 rounded-sm"></div>
              </div>
              <div className="size-12 bg-neutral-600 rounded-sm"></div>
            </div>
          </div>
          <div className="h-5 w-72 bg-neutral-700 rounded-sm mx-auto mt-4"></div>
        </div>
      </div>
      <div className="flex-1 flex flex-row">
        <div className="flex-1 flex flex-col p-4 gap-4">
          <div className="flex flex-row items-center gap-4 border-b border-neutral-200 pb-2">
            <div className="h-8 w-24 bg-neutral-900 rounded-sm"></div>
            <div className="h-8 w-24 bg-neutral-200 rounded-sm"></div>
            <div className="h-8 w-24 bg-neutral-200 rounded-sm"></div>
            <div className="h-8 w-24 bg-neutral-200 rounded-sm"></div>
            <div className="h-8 w-24 bg-neutral-200 rounded-sm"></div>
          </div>

          <div className="flex flex-col border border-neutral-200 rounded-lg">
            <div className="h-10 bg-neutral-100 flex flex-row items-center px-4">
              <div className="w-48 h-4 bg-neutral-300 rounded-sm"></div>
              <div className="flex-1"></div>
              <div className="flex flex-row space-x-4">
                <div className="w-12 h-4 bg-neutral-300 rounded-sm"></div>
                <div className="w-12 h-4 bg-neutral-300 rounded-sm"></div>
                <div className="w-12 h-4 bg-neutral-300 rounded-sm"></div>
                <div className="w-12 h-4 bg-neutral-300 rounded-sm"></div>
              </div>
            </div>
            <Score />
            <Score />
            <Score />
            <Score />
            <Score />
            <Score />
            <Score />
            <Score />
            <Score />
          </div>
        </div>
        <div className="w-80 h-full flex flex-col p-4 border-l border-neutral-200 gap-4 shrink-0">
          <div className="h-6 w-24 bg-neutral-200 rounded-sm"></div>
          <SideBarScore />
          <SideBarScore />
          <SideBarScore />
          <SideBarScore />
          <SideBarScore />
          <SideBarScore />
          <SideBarScore />
          <SideBarScore />
          <SideBarScore />
        </div>
      </div>
    </div>
  )
}
