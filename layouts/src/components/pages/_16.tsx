import { CalenderItem } from "./components/16/calender-item"
import { Column } from "./components/16/column"
import { Horizontal } from "./components/16/horizontal"
import { Vertical } from "./components/16/vertical"

export const _16 = () => {
  return (
    <div className="h-svh w-full flex flex-col overflow-hidden">
      <div className="flex flex-row h-full">
        <div className="w-64 border-r border-neutral-200 flex flex-col gap-4 h-full p-4 shrink-0">
          <div className="h-10 w-28 bg-neutral-900 rounded-sm"></div>
          <div className="grid grid-cols-7 grid-rows-6 gap-1 uppercase text-center text-xs">
            <CalenderItem className="text-neutral-500">S</CalenderItem>
            <CalenderItem className="text-neutral-500">M</CalenderItem>
            <CalenderItem className="text-neutral-500">T</CalenderItem>
            <CalenderItem className="text-neutral-500">W</CalenderItem>
            <CalenderItem className="text-neutral-500">T</CalenderItem>
            <CalenderItem className="text-neutral-500">F</CalenderItem>
            <CalenderItem className="text-neutral-500">S</CalenderItem>
            {
              new Array(16).fill(0).map((_, idx) => {
                return <CalenderItem key={idx}>{idx + 1}</CalenderItem>
              })
            }
            <CalenderItem className="bg-neutral-900 rounded-full text-white">17</CalenderItem>
            {
              new Array(13).fill(0).map((_, idx) => {
                return <CalenderItem key={idx}>{idx + 18}</CalenderItem>
              })
            }
            {
              new Array(5).fill(0).map((_, idx) => {
                return <CalenderItem key={idx}>{idx + 1}</CalenderItem>
              })
            }
          </div>
          <div className="h-px bg-neutral-200"></div>
          <div className="flex flex-col gap-2">
            <div className="h-4 w-20 bg-neutral-200 rounded-sm"></div>
            <div className="flex flex-row items-center gap-2">
              <div className="h-3 w-3 bg-neutral-400 rounded-sm"></div>
              <div className="h-4 flex-1 bg-neutral-100 rounded-sm"></div>
            </div>
            <div className="flex flex-row items-center gap-2">
              <div className="h-3 w-3 bg-neutral-400 rounded-sm"></div>
              <div className="h-4 flex-1 bg-neutral-100 rounded-sm"></div>
            </div>
            <div className="flex flex-row items-center gap-2">
              <div className="h-3 w-3 bg-neutral-400 rounded-sm"></div>
              <div className="h-4 flex-1 bg-neutral-100 rounded-sm"></div>
            </div>
          </div>
        </div>
        <div className="flex-1">
          <div className="h-14 w-full px-6 flex flex-row items-center gap-4 border-b border-neutral-200">
            <div className="size-8 bg-neutral-200 rounded-sm"></div>
            <div className="size-8 bg-neutral-200 rounded-sm"></div>
            <div className="h-6 w-32 bg-neutral-200 rounded-sm"></div>
            <div className="flex-1"></div>
            <div className="flex flex-row p-1 gap-1 rounded-sm bg-neutral-100">
              <div className="h-7 w-16 bg-white rounded-sm"></div>
              <div className="h-7 w-16 bg-neutral-100 rounded-sm"></div>
              <div className="h-7 w-16 bg-neutral-100 rounded-sm"></div>
            </div>
          </div>
          <div className="h-full flex flex-row">
            <div className="w-16 border-r border-neutral-200 flex flex-col shrink-0 h-full">
              <Vertical>8:00</Vertical>
              <Vertical>9:00</Vertical>
              <Vertical>10:00</Vertical>
              <Vertical>11:00</Vertical>
              <Vertical>12:00</Vertical>
              <Vertical>13:00</Vertical>
              <Vertical>14:00</Vertical>
              <Vertical>15:00</Vertical>
              <Vertical>16:00</Vertical>
              <Vertical>17:00</Vertical>
              <Vertical>18:00</Vertical>
              <Vertical>19:00</Vertical>
              <Vertical>20:00</Vertical>
              <Vertical>21:00</Vertical>
              <Vertical>22:00</Vertical>
              <Vertical>23:00</Vertical>
              <Vertical>24:00</Vertical>
            </div>
            <div className="h-full w-full flex flex-col overflow-x-scroll">
              <div className="h-12 w-full border-b border-neutral-200 flex flex-row items-center justify-center">
                <Horizontal day="Mon" date={15} />
                <Horizontal day="Tue" date={16} />
                <Horizontal day="Wed" date={17} />
                <Horizontal day="Thu" date={18} />
                <Horizontal day="Fri" date={19} />
                <Horizontal day="Sat" date={20} />
                <Horizontal day="Sun" date={21} />
                <Horizontal day="Mon" date={22} />
              </div>
              <div className="flex-1 flex flex-row">
                <Column></Column>
                <Column>
                  <div className="absolute left-1 right-1 top-8 h-16 bg-neutral-200 rounded text-xs p-1">
                  </div>
                </Column>
                <Column>
                  <div className="absolute left-1 right-1 top-24 h-12 bg-neutral-800 rounded text-xs p-1">
                  </div>
                </Column>
                <Column></Column>
                <Column>
                  <div className="absolute left-1 right-1 top-4 h-20 bg-neutral-300 rounded text-xs p-1">
                  </div>
                </Column>
                <Column></Column>
                <Column></Column>
                <Column></Column>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  )
}
