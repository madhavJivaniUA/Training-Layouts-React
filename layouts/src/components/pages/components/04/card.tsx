export const Card = () => {
    return (
    <div className="flex flex-row p-1 items-center justify-between gap-4">
        <div className="h-48 w-72 bg-neutral-300 rounded-md"></div>
        <div className="flex flex-col py-2 gap-2 h-full flex-1">
            <div className="h-4 w-32 bg-neutral-200 rounded-sm"></div>
            <div className="h-6 w-3/4 bg-neutral-200 rounded-sm"></div>
            <div className="flex-1"></div>
            <div className="h-6 w-24 bg-neutral-200 rounded-sm"></div>
        </div>
    </div>
    )
}
