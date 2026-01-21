import { CenterBarBox } from "./components/02/center-bar-box"
import { LeftBarBox } from "./components/02/left-bar-box"

export const _02 = () => {
  return (
      <div className="h-svh w-full flex flex-row">
          <div className="w-64 border-px border-r border-neutral-200 flex flex-col">
              <div className="p-4">
                  <div className="h-12 rounded-sm bg-neutral-900"></div>
              </div>
              <div className="flex-1 p-4 pt-0">
                  <div className="flex flex-col gap-1">
                      <LeftBarBox />
                      <LeftBarBox />
                      <LeftBarBox />
                      <LeftBarBox />

                      <div className="h-px my-2 bg-neutral-200"></div>

                      <LeftBarBox />
                      <LeftBarBox />
                  </div>
              </div>
          </div>
          <div className="flex-1 flex flex-col">
              <div className="flex flex-row justify-between items-center px-4 h-14 border-b border-neutral-200">
                  <div className="flex flex-row gap-2">
                      <div className="size-8 rounded-sm bg-neutral-200"></div>
                      <div className="size-8 rounded-sm bg-neutral-200"></div>
                  </div>
                  <div className="w-64 h-8 bg-neutral-200 mx-2 rounded-sm"></div>
              </div>

              <div className="p-4 flex flex-col h-[calc(100vh-3.5rem)] overflow-scroll">
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
                  <CenterBarBox />
              </div>
          </div>
      </div>
  )
}
