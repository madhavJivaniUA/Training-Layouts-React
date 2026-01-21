import { LeftCard } from "./components/09/left-card"
import { Msg } from "./components/09/msg"

export const _09 = () => {
  return (
    <div className="h-svh w-full flex flex-col overflow-hidden">
      <div className="h-14 border-b border-neutral-200 flex flex-row items-center shrink-0">
        <div className="px-6 border-r border-neutral-200 h-full w-64 flex justify-center items-center">
          <div className="h-8 flex-1 bg-neutral-200 rounded-sm"></div>
        </div>
        <div className="flex-1 flex flex-row px-6 items-center gap-3 h-full">
          <div className="size-10 rounded-full bg-neutral-200"></div>
          <div className="flex flex-col h-full gap-1 justify-center">
            <div className="h-5 w-32 rounded-sm bg-neutral-200"></div>
            <div className="h-3 w-20 rounded-sm bg-neutral-100"></div>
          </div>
          <div className="flex-1"></div>
          <div className="size-8 rounded-sm bg-neutral-200"></div>
          <div className="size-8 rounded-sm bg-neutral-200"></div>
          <div className="size-8 rounded-sm bg-neutral-200"></div>
        </div>
      </div>

      <div className="flex flex-row h-[calc(100%-3.5rem)]">
        <div className="w-64 border-r border-neutral-200 h-full flex flex-col overflow-y-scroll shrink-0">
          <LeftCard className="bg-neutral-100" />
          <LeftCard />
          <LeftCard />
          <LeftCard />
          <LeftCard />
          <LeftCard />
          <LeftCard />
          <LeftCard />
          <LeftCard />
          <LeftCard />
          <LeftCard />
          <LeftCard />
          <LeftCard />
          <LeftCard />
          <LeftCard />
          <LeftCard />
          <LeftCard />
        </div>
        <div className="w-full flex flex-col">
          <div className="flex h-full flex-col p-6 overflow-auto gap-4">
            <div className="flex gap-3">
              <div className="h-8 w-8 bg-neutral-200 rounded-full shrink-0"></div>
              <div className="max-w-md bg-neutral-100 rounded-2xl rounded-tl-none p-4">
                <div className="h-4 w-64 bg-neutral-200 rounded"></div>
              </div>
            </div>
            <div className="flex gap-3 self-end">
              <div className="max-w-md bg-neutral-900 rounded-2xl rounded-tr-none p-4">
                <div className="h-4 w-48 bg-neutral-700 rounded"></div>
                <div className="h-4 w-32 bg-neutral-700 rounded mt-2"></div>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="h-8 w-8 bg-neutral-200 rounded-full shrink-0"></div>
              <div className="max-w-md bg-neutral-100 rounded-2xl rounded-tl-none p-4">
                <div className="h-4 w-80 bg-neutral-200 rounded"></div>
                <div className="h-4 w-48 bg-neutral-200 rounded mt-2"></div>
              </div>
            </div>
            <div className="flex gap-3 self-end">
              <div className="max-w-md bg-neutral-900 rounded-2xl rounded-tr-none p-4">
                <div className="h-4 w-56 bg-neutral-700 rounded"></div>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="h-8 w-8 bg-neutral-200 rounded-full shrink-0"></div>
              <div className="max-w-md bg-neutral-100 rounded-2xl rounded-tl-none p-4">
                <div className="h-4 w-64 bg-neutral-200 rounded"></div>
              </div>
            </div>
            <Msg />
            <Msg/>
            <Msg/>
            <Msg/>
            <Msg/>
            <Msg/>
            <Msg/>
            <Msg/>
            <Msg/>
            <Msg/>
            <Msg/>
            <Msg />
          </div>
          <div className="h-20 border-t border-neutral-200 p-4 flex items-center gap-3">
            <div className="h-10 w-10 bg-neutral-100 rounded"></div>
            <div className="flex-1 h-12 bg-neutral-100 rounded-full"></div>
            <div className="h-10 w-10 bg-neutral-900 rounded-full"></div>
          </div>
        </div>

      </div>
    </div>
  )
}
