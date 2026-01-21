import { CenterBarBox } from "./components/01/center-bar-box"
import { LeftBarBox } from "./components/01/left-bar-box"

export const _01 = () => {
    return (
        <div className="flex flex-row w-full h-svh">
            <div className="w-64 border-r border-neutral-200 p-4 flex flex-col gap-2">
                <LeftBarBox />
                <LeftBarBox/>
                <LeftBarBox/>
                <LeftBarBox/>
                <LeftBarBox/>
                <LeftBarBox/>
                <LeftBarBox/>
                <LeftBarBox />
                <div className="flex-1"></div>
                <LeftBarBox className="h-12 bg-neutral-900" />
            </div>
            <div className="flex-1 border-r border-neutral-200 flex flex-col">
                <div className="h-14 border-b border-neutral-200"></div>
                <div className="flex-1 p-4 flex flex-col gap-4 overflow-auto">
                    <CenterBarBox />
                    <CenterBarBox  className="h-56"/>
                    <CenterBarBox />
                </div>
            </div>
            <div className="w-80 p-4 flex flex-col gap-4">
                <div className="h-10 bg-neutral-100 rounded-full"></div>
                <div className="h-48 bg-neutral-100 rounded-xl"></div>
                <div className="h-64 bg-neutral-100 rounded-xl"></div>
            </div>
        </div>
    )
}
