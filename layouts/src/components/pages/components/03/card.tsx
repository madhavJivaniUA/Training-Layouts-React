export const Card = () => {
    return (
        <div className="h-80 flex-1 rounded-xl bg-neutral-100 overflow-hidden">
            <div className="h-48 bg-neutral-200 w-full"></div>
            <div className="p-4 flex flex-col gap-2">
                <div className="h-5 w-3/4 bg-neutral-200 rounded-sm"></div>
                <div className="h-4 w-1/2 rounded-sm bg-neutral-200"></div>
                <div className="h-6 bg-neutral-200 rounded-md w-1/3"></div>
            </div>
        </div>
    )
}
