import { Card } from "./components/07/card"

export const _07 = () => {
  return (
    <div className="h-svh w-full flex flex-col overflow-hidden">
      <div className="h-14 border-b border-neutral-200 flex items-center px-6 gap-4">
        <div className="h-6 w-40 bg-neutral-200 rounded"></div>
        <div className="flex-1"></div>
        <div className="h-8 w-32 bg-neutral-100 rounded"></div>
        <div className="h-8 w-24 bg-neutral-900 rounded"></div>
      </div>
      <div className="h-12 border-b border-neutral-200 flex items-center px-6 gap-2">
        <div className="h-7 w-28 bg-neutral-100 rounded-full"></div>
        <div className="h-7 w-28 bg-neutral-100 rounded-full"></div>
        <div className="h-7 w-28 bg-neutral-100 rounded-full"></div>
        <div className="flex-1"></div>
        <div className="h-7 w-48 bg-neutral-100 rounded"></div>
      </div>

      <div className="flex-1 overflow-auto">
        <div className="w-full">
          <Card className="h-10 sticky top-0 bg-neutral-100"/>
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
          <Card />
          <Card />
        </div>
      </div>
      <div className="h-12 border-t border-neutral-200 flex items-center justify-between px-6">
        <div className="h-5 w-32 bg-neutral-200 rounded"></div>
        <div className="flex gap-2">
          <div className="h-8 w-8 bg-neutral-100 rounded"></div>
          <div className="h-8 w-8 bg-neutral-200 rounded"></div>
          <div className="h-8 w-8 bg-neutral-100 rounded"></div>
          <div className="h-8 w-8 bg-neutral-100 rounded"></div>
          <div className="h-8 w-8 bg-neutral-100 rounded"></div>
        </div>
      </div>
    </div>
  )
}
