import { DisplayTable } from "./components/06/display-table"
import { ScrollCard } from "./components/06/scroll-card"
import { SmallCard } from "./components/06/small-card"

export const _06 = () => {
  return (
    <div className="h-svh w-full flex flex-col overflow-hidden">
      <div className="h-14 px-6 flex flex-row border-b border-neutral-200 shrink-0 items-center gap-4">
        <div className="size-8 bg-neutral-200 rounded-sm"></div>
        <div className="h-6 w-48 bg-neutral-200 rounded-sm"></div>
        <div className="flex-1"></div>
        <div className="h-8 w-20 bg-neutral-100 rounded-sm"></div>
        <div className="h-8 w-20 bg-neutral-900 rounded-sm"></div>
      </div>
      <div className="bg-neutral-100 p-6 border-b border-neutral-200 shrink-0">
        <div className="flex gap-6">
          <div className="h-20 w-20 bg-neutral-300 rounded-full"></div>
          <div className="flex-1 flex flex-col gap-2">
            <div className="h-8 w-64 bg-neutral-300 rounded"></div>
            <div className="h-5 w-96 bg-neutral-200 rounded"></div>
            <div className="flex gap-4 mt-2">
              <div className="h-8 w-28 bg-white rounded border border-neutral-300"></div>
              <div className="h-8 w-28 bg-white rounded border border-neutral-300"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-row h-[calc(100%-12rem)]">
        <div className="flex-1 h-full overflow-y-scroll">
          <div className="flex flex-col h-12 border-b border-neutral-200">
            <div className="w-[calc(100%-80px)] h-full mx-auto">
              <div className="flex flex-row gap-6 h-full items-center overflow-x-auto">
                <SmallCard className="bg-neutral-900" />
                <SmallCard />
                <SmallCard />
                <SmallCard />
                <SmallCard />
                <SmallCard />
                <SmallCard />
                <SmallCard />
                <SmallCard />
                <SmallCard />
                <SmallCard />
                <SmallCard />
                <SmallCard />
                <SmallCard />
                <SmallCard />
                <SmallCard />
                <SmallCard />
              </div>
            </div>
          </div>
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="grid grid-cols-2 gap-6">
              <DisplayTable />
              <DisplayTable />
            </div>
          </div>
        </div>
        <div className="w-80 border-l border-neutral-200 p-4 flex flex-col gap-4 h-full overflow-y-auto">
          <div className="h-6 w-24 bg-neutral-200 rounded"></div>
          <ScrollCard />
          <ScrollCard />
          <ScrollCard />
          <ScrollCard />
          <ScrollCard />
          <ScrollCard />
          <ScrollCard />
          <ScrollCard />
          <ScrollCard />
          <ScrollCard />
          <ScrollCard />
          <ScrollCard />
          <ScrollCard />
          <ScrollCard />
          <ScrollCard />
          <ScrollCard />
          <ScrollCard />
          <ScrollCard />
        </div>
      </div>
    </div>
  )
}
