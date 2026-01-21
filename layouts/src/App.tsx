import { useState } from "react"
import { Navbar } from "./components/navbar"
import type { PageIdType } from "./lib/types"
import { Display } from "./components/display"


export const App = () => {
    const [pageId, setPageId] = useState<PageIdType>(1)
    return (
        <div className='h-svh w-screen flex flex-col'>
            <Navbar pageId={pageId} setPageId={setPageId} />
            <div className="max-h-[calc(100%-5.5rem)] w-full">
                <Display pageId={pageId} />
            </div>
        </div>
    )
}
