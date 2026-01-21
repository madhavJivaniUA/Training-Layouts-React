import React from 'react'
import { cn } from '../../lib/utils'

export const Button = ({children,onClick,className} : {children : React.ReactNode, onClick? : () => void, className? : string}) => {
  return (
    <button
          className={cn("cursor-pointer px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap transition-colors bg-neutral-100 text-neutral-600 hover:bg-neutral-200",className)}
          onClick={onClick}
    >{children}
    </button>
  )
}
