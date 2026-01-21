import { Result } from "./components/11/result"

export const _11 = () => {
  return (
    <div className="h-svh w-full flex flex-col overflow-hidden">
      <div className="border-b border-neutral-200 px-6 py-4">
        <div className="flex flex-row items-center gap-6 h-12">
          <div className="bg-neutral-300 h-8 w-24 rounded-sm"></div>
          <div className="h-12 flex-1 max-w-2xl rounded-full bg-neutral-100 border-1 border-neutral-300"></div>
          <div className="flex-1"></div>
          <div className="size-8 bg-neutral-200 rounded-sm"></div>
          <div className="size-8 bg-neutral-200 rounded-full"></div>
        </div>
        <div className="flex flex-row gap-6 mt-4 ml-32">
          <div className="h-5 w-12 bg-neutral-900 rounded-sm"></div>
          <div className="h-5 w-16 bg-neutral-200 rounded-sm"></div>
          <div className="h-5 w-14 bg-neutral-200 rounded-sm"></div>
          <div className="h-5 w-12 bg-neutral-200 rounded-sm"></div>
          <div className="h-5 w-10 bg-neutral-200 rounded-sm"></div>
        </div>
      </div>
      <div className="flex flex-col gap-4 px-6 py-4 flex-1 overflow-y-scroll">
        <div className="max-w-2xl ml-32 w-full">
          <div className="h-4 w-48 bg-neutral-200 rounded mb-6"></div>
          <Result />
          <Result />
          <Result />
          <Result />
          <Result />
          <Result />
          <Result />
          <Result />
          <Result />
          <Result />
          <Result />
        </div>
      </div>
    </div>
  )
}
