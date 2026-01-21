import { Card } from "./components/03/card"

export const _03 = () => {
  return (
    <div className="h-svh w-full flex flex-col">
      <div className="h-16 w-full flex flex-row items-center justify-between px-6 gap-2 border-b border-neutral-200 shrink-0">
        <div className="h-8 w-32 bg-neutral-900 rounded-sm"></div>
        <div className="h-10 w-80 bg-neutral-200 rounded-full"></div>
        <div className="size-8 bg-neutral-200 rounded-full"></div>
      </div>
      <div className="w-full h-full flex flex-row">
        <div className="w-72 h-full p-4 border-r border-neutral-200 flex flex-col gap-8">
          <div className="w-full flex flex-col gap-2">
            <div className="h-5 w-20 rounded-md bg-neutral-300"></div>
            <div className="w-full h-10 rounded-md bg-neutral-100"></div>
          </div>

          <div className="w-full flex flex-col gap-2">
            <div className="h-5 w-20 rounded-md bg-neutral-300"></div>
            <div className="w-full h-2 rounded-md bg-neutral-100"></div>
          </div>

          <div className="w-full flex flex-col gap-2">
            <div className="h-5 w-20 rounded-md bg-neutral-300"></div>
            <div className="w-full h-6 rounded-md bg-neutral-100"></div>
            <div className="w-full h-6 rounded-md bg-neutral-100"></div>
            <div className="w-full h-6 rounded-md bg-neutral-100"></div>
          </div>

          <div className="w-full flex flex-col gap-2">
            <div className="h-5 w-20 rounded-md bg-neutral-300"></div>
            <div className="w-full h-6 rounded-md bg-neutral-100"></div>
            <div className="w-full h-6 rounded-md bg-neutral-100"></div>
          </div>
        </div>
        <div className="flex-1 h-full p-6 flex flex-col gap-4">
          <div className="flex flex-row items-center justify-between">
            <div className="h-6 w-48 bg-neutral-200 rounded-md"></div>
            <div className="h-8 w-32 rounded-md bg-neutral-100"></div>
          </div>
          <div className="h-[90%]">
            <div className="grid grid-cols-3 gap-3 overflow-scroll h-full">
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
              <Card />
              <Card />
              <Card />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
