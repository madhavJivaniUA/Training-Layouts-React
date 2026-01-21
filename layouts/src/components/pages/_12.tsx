import { SideVideo } from "./components/12/side-video"

export const _12 = () => {
  return (
    <div className="h-svh w-full flex flex-col overflow-hidden">
      <div className="flex flex-row items-center gap-4 px-6 border-b border-neutral-200 h-14 w-full">
        <div className="h-6 w-24 rounded-sm bg-neutral-900"></div>
        <div className="flex-1 max-w-xl h-10 bg-neutral-100 rounded-full mx-auto"></div>
        <div className="flex flex-row gap-4">
          <div className="size-8 bg-neutral-200 rounded-sm"></div>
          <div className="size-8 bg-neutral-200 rounded-sm"></div>
          <div className="size-8 bg-neutral-200 rounded-full"></div>
        </div>
      </div>

      <div className="flex-1 flex flex-row p-6 gap-6 overflow-y-scroll">
        <div className="flex-1 flex flex-col gap-4">
          <div className="aspect-video bg-neutral-900 rounded-xl"></div>
          <div className="flex flex-col gap-3">
            <div className="h-6 w-3/4 bg-neutral-300 rounded-sm"></div>
            <div className="flex flex-row items-center gap-4">
              <div className="size-10 bg-neutral-300 rounded-full"></div>
              <div className="flex flex-col gap-1">
                <div className="h-4 w-32 bg-neutral-200 rounded-sm"></div>
                <div className="h-3 w-24 bg-neutral-100 rounded-sm"></div>
              </div>
              <div className="h-9 w-28 bg-neutral-900 rounded-full ml-4"></div>
              <div className="flex-1"></div>
              <div className="flex flex-row gap-2">
                <div className="h-9 w-24 bg-neutral-200 rounded-full"></div>
                <div className="h-9 w-20 bg-neutral-200 rounded-full"></div>
                <div className="h-9 w-9 bg-neutral-200 rounded-full"></div>
              </div>
            </div>
          </div>
          <div className="bg-neutral-200 rounded-xl p-4">
            <div className="h-4 w-48 bg-neutral-300 rounded-sm mb-2"></div>
            <div className="h-4 w-full bg-neutral-300 rounded-sm"></div>
          </div>
        </div>
        <div className="h-full w-96 flex flex-col gap-3">
          <SideVideo />
          <SideVideo />
          <SideVideo />
          <SideVideo />
          <SideVideo />
          <SideVideo />
          <SideVideo />
          <SideVideo />
          <SideVideo />
          <SideVideo />
          <SideVideo />
          <SideVideo />
        </div>
      </div>
    </div>
  )
}
