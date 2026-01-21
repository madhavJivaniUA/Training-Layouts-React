import { BUTTONS, SOURCES } from "../lib/constants"
import type { PageIdType } from "../lib/types";
import { cn } from "../lib/utils";
import { Button } from "./ui/button"

export const Navbar = ({ pageId, setPageId }: { pageId: PageIdType, setPageId: React.Dispatch<React.SetStateAction<PageIdType>> }) => {
    const buttonArray = BUTTONS;
    return (
        <>
            <div className="h-14 border-b border-neutral-200 flex items-center px-4 gap-2 overflow-x-auto shrink-0">
                <span className="text-sm font-medium text-neutral-500 mr-2 shrink-0">Layouts:</span>
                {buttonArray.map((item, idx) => {
                    return <Button
                        className={cn((pageId === idx + 1) ? "bg-neutral-900 text-white hover:bg-neutral-950" : "")}
                        onClick={() => (setPageId((idx + 1) as PageIdType))}>
                        {item}
                    </Button>
                })}
            </div>
            <div className="h-8 bg-neutral-100 border-b border-neutral-200 flex items-center px-4 shrink-0">
                <span className="text-xs text-neutral-500">Source: {SOURCES[pageId-1]}</span>
            </div>
        </>
    )
}
