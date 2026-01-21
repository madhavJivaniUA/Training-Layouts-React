import { Card } from "./components/04/card"

export const _04 = () => {
  return (
    <div className="h-svh w-full flex flex-col overflow-hidden">
      <div className="flex flex-row h-16 shrink-0 items-center border-b border-neutral-200 px-6 gap-4">
        <div className="h-8 w-32 bg-neutral-900 rounded-sm"></div>
        <div className="max-w-xl flex-1 bg-neutral-200 rounded-full h-10"></div>
        <div className="flex-1"></div>
        <div className="size-8 rounded-full bg-neutral-200"></div>
      </div>
      <div className="flex flex-row h-full w-full">
        <div className="flex flex-1 flex-col">
          <div className="flex flex-row w-full h-12 border-b border-neutral-200 items-center gap-2 px-4 shrink-0">
            <div className="h-8 w-24 bg-neutral-200 rounded-full"></div>
            <div className="h-8 w-24 bg-neutral-200 rounded-full"></div>
            <div className="h-8 w-24 bg-neutral-200 rounded-full"></div>
          </div>
          <div className="h-[calc(100%-8rem)]">
            <div className="p-4 flex flex-col gap-4 overflow-scroll h-full">
              <Card />
              <Card />
              <Card />
              <Card />
              <Card />
              <Card />
              <Card />
              <Card />
              <Card />
              <Card />
              <Card />
              <Card />
              <Card />
              <Card />
              <Card />
            </div>
          </div>
        </div>
        <div className="w-1/2 bg-neutral-300 relative isolate">
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            <div className="size-10 rounded-md bg-neutral-100"></div>
            <div className="size-10 rounded-md bg-neutral-100"></div>
          </div>
          <div className="absolute top-20 left-32 h-8 px-3 bg-white rounded-full shadow"></div>
          <div className="absolute top-40 right-48 h-8 px-3 bg-white rounded-full shadow"></div>
        </div>
      </div>
    </div>
  )
}
