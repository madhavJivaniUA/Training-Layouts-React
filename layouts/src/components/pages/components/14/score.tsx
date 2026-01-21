import { cn } from "../../../../lib/utils"

export const Score = ({className} : {className? : string}) => {
    return (
        <div className={cn("h-12 flex flex-row items-center px-4 border-neutral-200 border-t",className)}>
            <div className="w-48 h-4 bg-neutral-200 rounded-sm"></div>
            <div className="flex-1"></div>
            <div className="flex flex-row space-x-4">
                <div className="w-12 h-4 bg-neutral-100 rounded-sm"></div>
                <div className="w-12 h-4 bg-neutral-100 rounded-sm"></div>
                <div className="w-12 h-4 bg-neutral-100 rounded-sm"></div>
                <div className="w-12 h-4 bg-neutral-100 rounded-sm"></div>
            </div>
        </div>
    )
}
